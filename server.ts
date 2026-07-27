import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini client server-side
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// API Endpoint to analyze IELTS passage
app.post("/api/analyze", async (req, res) => {
  try {
    const { text, targetLang = 'Chinese' } = req.body;
    
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ error: "Please provide a valid text passage to analyze." });
    }

    const ai = getAiClient();
    
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured. Falling back to local heuristic analysis.",
        useFallback: true
      });
    }

    const systemInstruction = `You are Lumina PIE, an expert IELTS Academic Reading Master and Linguistic Analyst.
Your task is to analyze the user's English reading passage according to the PIE Framework:
- [P] Point: Core thesis, topic sentence, claim, or main argument.
- [I] Illustration: Elaboration, mechanism, explanation, or theoretical context.
- [E] Evidence: Empirical data, specific examples, historical dates, scientific statistics, or research findings.

Analyze EVERY sentence in the passage into paragraphs and sentence-level objects.
Extract 4-8 Band 8+ academic vocabulary words (with phonetics, CEFR level, definition, synonyms, translation in ${targetLang}).
Extract 3-6 authentic academic collocations.
Predict 2-4 probable IELTS Reading question types (e.g. Matching Headings, True/False/Not Given, Summary Completion).
Provide contextual translation into ${targetLang} for each sentence.`;

    const prompt = `Please analyze the following passage thoroughly into structured JSON:

PASSAGE:
"""
${text}
"""`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Suggested or extracted title for the passage" },
            topicCategory: { type: Type.STRING, description: "Academic field e.g. Agronomy, History, Cognitive Psychology" },
            wordCount: { type: Type.INTEGER },
            overallSummary: { type: Type.STRING, description: "Concise summary of the passage's argument" },
            readabilityLevel: { type: Type.STRING, description: "Estimated IELTS Band score e.g. Band 8.0" },
            paragraphs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  paragraphIndex: { type: Type.INTEGER },
                  mainIdea: { type: Type.STRING },
                  headingRecommendation: { type: Type.STRING },
                  sentences: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        sentenceIndex: { type: Type.INTEGER },
                        text: { type: Type.STRING },
                        pieRole: { type: Type.STRING, description: "point, illustration, or evidence" },
                        pieLabel: { type: Type.STRING, description: "Descriptive tag e.g. Core Thesis Point" },
                        confidence: { type: Type.NUMBER },
                        explanation: { type: Type.STRING, description: "Why this sentence plays this PIE role" },
                        translation: { type: Type.STRING, description: `Translation into ${targetLang}` },
                        vocabularyIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                        collocationIds: { type: Type.ARRAY, items: { type: Type.STRING } }
                      },
                      required: ["id", "sentenceIndex", "text", "pieRole", "pieLabel", "explanation", "translation"]
                    }
                  }
                },
                required: ["paragraphIndex", "mainIdea", "sentences"]
              }
            },
            vocabulary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  word: { type: Type.STRING },
                  phonetic: { type: Type.STRING },
                  pos: { type: Type.STRING },
                  cefrLevel: { type: Type.STRING },
                  definition: { type: Type.STRING },
                  contextSentence: { type: Type.STRING },
                  synonyms: { type: Type.ARRAY, items: { type: Type.STRING } },
                  ieltsBandNote: { type: Type.STRING },
                  translation: { type: Type.STRING }
                },
                required: ["id", "word", "phonetic", "definition", "translation"]
              }
            },
            collocations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  collocation: { type: Type.STRING },
                  type: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  exampleInPassage: { type: Type.STRING },
                  ieltsUsageTip: { type: Type.STRING },
                  translation: { type: Type.STRING }
                },
                required: ["id", "collocation", "explanation", "translation"]
              }
            },
            predictedQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  questionType: { type: Type.STRING },
                  description: { type: Type.STRING },
                  targetSentenceIndices: { type: Type.ARRAY, items: { type: Type.INTEGER } },
                  sampleQuestion: { type: Type.STRING }
                },
                required: ["id", "questionType", "description", "sampleQuestion"]
              }
            }
          },
          required: ["title", "overallSummary", "paragraphs", "vocabulary", "collocations", "predictedQuestions"]
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response returned from Gemini AI.");
    }

    const data = JSON.parse(responseText);
    return res.json({ success: true, result: data });

  } catch (err: any) {
    console.error("Error in /api/analyze:", err);
    return res.status(500).json({ error: err.message || "Failed to analyze passage with Gemini AI." });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Lumina PIE server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
