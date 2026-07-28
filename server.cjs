var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json({ limit: "10mb" }));
var getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new import_genai.GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
};
app.post("/api/analyze", async (req, res) => {
  try {
    const { text, targetLang = "Chinese" } = req.body;
    if (!text || typeof text !== "string" || text.trim().length === 0) {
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
          type: import_genai.Type.OBJECT,
          properties: {
            title: { type: import_genai.Type.STRING, description: "Suggested or extracted title for the passage" },
            topicCategory: { type: import_genai.Type.STRING, description: "Academic field e.g. Agronomy, History, Cognitive Psychology" },
            wordCount: { type: import_genai.Type.INTEGER },
            overallSummary: { type: import_genai.Type.STRING, description: "Concise summary of the passage's argument" },
            readabilityLevel: { type: import_genai.Type.STRING, description: "Estimated IELTS Band score e.g. Band 8.0" },
            paragraphs: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  paragraphIndex: { type: import_genai.Type.INTEGER },
                  mainIdea: { type: import_genai.Type.STRING },
                  headingRecommendation: { type: import_genai.Type.STRING },
                  sentences: {
                    type: import_genai.Type.ARRAY,
                    items: {
                      type: import_genai.Type.OBJECT,
                      properties: {
                        id: { type: import_genai.Type.STRING },
                        sentenceIndex: { type: import_genai.Type.INTEGER },
                        text: { type: import_genai.Type.STRING },
                        pieRole: { type: import_genai.Type.STRING, description: "point, illustration, or evidence" },
                        pieLabel: { type: import_genai.Type.STRING, description: "Descriptive tag e.g. Core Thesis Point" },
                        confidence: { type: import_genai.Type.NUMBER },
                        explanation: { type: import_genai.Type.STRING, description: "Why this sentence plays this PIE role" },
                        translation: { type: import_genai.Type.STRING, description: `Translation into ${targetLang}` },
                        vocabularyIds: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.STRING } },
                        collocationIds: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.STRING } }
                      },
                      required: ["id", "sentenceIndex", "text", "pieRole", "pieLabel", "explanation", "translation"]
                    }
                  }
                },
                required: ["paragraphIndex", "mainIdea", "sentences"]
              }
            },
            vocabulary: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  id: { type: import_genai.Type.STRING },
                  word: { type: import_genai.Type.STRING },
                  phonetic: { type: import_genai.Type.STRING },
                  pos: { type: import_genai.Type.STRING },
                  cefrLevel: { type: import_genai.Type.STRING },
                  definition: { type: import_genai.Type.STRING },
                  contextSentence: { type: import_genai.Type.STRING },
                  synonyms: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.STRING } },
                  ieltsBandNote: { type: import_genai.Type.STRING },
                  translation: { type: import_genai.Type.STRING }
                },
                required: ["id", "word", "phonetic", "definition", "translation"]
              }
            },
            collocations: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  id: { type: import_genai.Type.STRING },
                  collocation: { type: import_genai.Type.STRING },
                  type: { type: import_genai.Type.STRING },
                  explanation: { type: import_genai.Type.STRING },
                  exampleInPassage: { type: import_genai.Type.STRING },
                  ieltsUsageTip: { type: import_genai.Type.STRING },
                  translation: { type: import_genai.Type.STRING }
                },
                required: ["id", "collocation", "explanation", "translation"]
              }
            },
            predictedQuestions: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  id: { type: import_genai.Type.STRING },
                  questionType: { type: import_genai.Type.STRING },
                  description: { type: import_genai.Type.STRING },
                  targetSentenceIndices: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.INTEGER } },
                  sampleQuestion: { type: import_genai.Type.STRING }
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
  } catch (err) {
    console.error("Error in /api/analyze:", err);
    return res.status(500).json({ error: err.message || "Failed to analyze passage with Gemini AI." });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Lumina PIE server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
