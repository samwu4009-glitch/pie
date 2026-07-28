import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LandingView } from './components/LandingView';
import { MouseTrackingGlassLens } from './components/MouseTrackingGlassLens';
import { FloatingPrisms3D } from './components/FloatingPrisms3D';
import { Header } from './components/Header';
import { HeroInput } from './components/HeroInput';
import { PIEMatrixView } from './components/PIEMatrixView';
import { LinguisticSidePanel } from './components/LinguisticSidePanel';
import { SAMPLE_PASSAGES } from './data/samplePassages';
import { PassageAnalysisResult } from './types';
import { ArrowLeft, Download, Loader2 } from 'lucide-react';

// 3D Side-Swipe (Flip) Page Transition Variants
const pageVariants = {
  initial: { 
    opacity: 0, 
    x: '100%', 
    rotateY: -20, 
    scale: 0.9 
  },
  animate: { 
    opacity: 1, 
    x: 0, 
    rotateY: 0, 
    scale: 1, 
    transition: { 
      duration: 0.6, 
      ease: [0.22, 1, 0.36, 1] 
    } 
  },
  exit: { 
    opacity: 0, 
    x: '-100%', 
    rotateY: 20, 
    scale: 0.9, 
    transition: { 
      duration: 0.5, 
      ease: 'easeInOut' 
    } 
  }
};

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'analysis'>('landing');
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<PassageAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedSentenceId, setSelectedSentenceId] = useState<string | null>(null);
  const [hoveredVocabOrCollocationWord, setHoveredVocabOrCollocationWord] = useState<string | null>(null);
  const [targetLang, setTargetLang] = useState<string>('Chinese');

  // Dynamically inject html2pdf.js bundle from CDN
  useEffect(() => {
    if (!document.getElementById('html2pdf-cdn-script')) {
      const script = document.createElement('script');
      script.id = 'html2pdf-cdn-script';
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // PDF Export Handler using html2pdf.js
  const handleExportPdf = async () => {
    if (!analysisResult) return;
    setIsExportingPdf(true);
    try {
      let html2pdf = (window as any).html2pdf;

      if (!html2pdf) {
        try {
          const html2pdfModule = await import('html2pdf.js');
          html2pdf = html2pdfModule.default || (window as any).html2pdf;
        } catch {
          html2pdf = (window as any).html2pdf;
        }
      }

      const element = document.getElementById('lumina-export-matrix') || document.getElementById('pie-matrix-export-container');
      if (!element) {
        window.print();
        setIsExportingPdf(false);
        return;
      }

      if (!html2pdf) {
        window.print();
        setIsExportingPdf(false);
        return;
      }

      const opt = {
        margin: [10, 10, 10, 10],
        filename: 'Lumina_PIE_Analysis.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#F7F6F2',
          onclone: (clonedDoc: Document) => {
            const styleAndLinkElements = clonedDoc.querySelectorAll('style, link[rel="stylesheet"]');
            styleAndLinkElements.forEach((el) => el.remove());

            const originalContainer = document.getElementById('lumina-export-matrix') || document.getElementById('pie-matrix-export-container');
            const clonedContainer = clonedDoc.getElementById('lumina-export-matrix') || clonedDoc.getElementById('pie-matrix-export-container');

            const safeColor = (val: string, fallback = 'transparent'): string => {
              if (!val || /ok(lab|lch)/i.test(val)) return fallback;
              return val;
            };

            if (originalContainer && clonedContainer) {
              const liveElements = [originalContainer, ...Array.from(originalContainer.querySelectorAll('*'))];
              const clonedElements = [clonedContainer, ...Array.from(clonedContainer.querySelectorAll('*'))];

              liveElements.forEach((liveNode, i) => {
                const clonedNode = clonedElements[i];
                if (liveNode instanceof HTMLElement && clonedNode instanceof HTMLElement) {
                  const cs = window.getComputedStyle(liveNode);
                  clonedNode.style.display = cs.display;
                  clonedNode.style.flexDirection = cs.flexDirection;
                  clonedNode.style.alignItems = cs.alignItems;
                  clonedNode.style.justifyContent = cs.justifyContent;
                  clonedNode.style.gridTemplateColumns = cs.gridTemplateColumns;
                  clonedNode.style.gap = cs.gap;
                  clonedNode.style.width = cs.width;
                  clonedNode.style.height = cs.height;
                  clonedNode.style.maxWidth = cs.maxWidth;
                  clonedNode.style.fontFamily = cs.fontFamily;
                  clonedNode.style.fontSize = cs.fontSize;
                  clonedNode.style.fontWeight = cs.fontWeight;
                  clonedNode.style.fontStyle = cs.fontStyle;
                  clonedNode.style.lineHeight = cs.lineHeight;
                  clonedNode.style.letterSpacing = cs.letterSpacing;
                  clonedNode.style.textAlign = cs.textAlign;
                  clonedNode.style.padding = cs.padding;
                  clonedNode.style.margin = cs.margin;
                  clonedNode.style.borderRadius = cs.borderRadius;
                  clonedNode.style.opacity = cs.opacity;
                  clonedNode.style.color = safeColor(cs.color, '#2A2A2A');
                  clonedNode.style.backgroundColor = safeColor(cs.backgroundColor, 'transparent');
                  clonedNode.style.borderColor = safeColor(cs.borderColor, '#E5E0D8');
                  clonedNode.style.borderWidth = cs.borderWidth;
                  clonedNode.style.borderStyle = cs.borderStyle;
                  clonedNode.style.backdropFilter = 'none';
                  (clonedNode.style as any).webkitBackdropFilter = 'none';
                  clonedNode.style.transform = 'none';
                }
              });

              clonedContainer.style.backgroundColor = '#FAF9F5';
              clonedContainer.style.boxShadow = 'none';
              clonedContainer.style.border = '1px solid #E5E0D8';
              clonedContainer.style.padding = '24px';
              clonedContainer.style.borderRadius = '24px';
            }
          }
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };

      const pdfWorker = html2pdf().set(opt).from(element);
      await pdfWorker.save('Lumina_PIE_Analysis.pdf');
    } catch (err) {
      console.error('PDF export failed:', err);
      window.print();
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleStartAnalysisView = () => {
    setCurrentView('analysis');
  };

  const handleSelectSample = (sampleId: string) => {
    setCurrentView('analysis');
    setSelectedSampleId(sampleId);
    setErrorMessage(null);
    const sample = SAMPLE_PASSAGES.find((s) => s.id === sampleId);
    if (sample) {
      setAnalysisResult(sample.precomputedAnalysis);
      setSelectedSentenceId(null);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setSelectedSampleId(null);
    setSelectedSentenceId(null);
    setErrorMessage(null);
  };

  const handleReturnToLanding = () => {
    setCurrentView('landing');
    setAnalysisResult(null);
    setSelectedSampleId(null);
  };

  // 【核心升级】前端直连 Google Gemini API 实时解析新段落
  const handleAnalyzePassage = async (text: string) => {
    setIsAnalyzing(true);
    setErrorMessage(null);
    setSelectedSampleId(null);

    try {
      const { GoogleGenAI } = await import('@google/genai');
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      
      if (!apiKey) {
        throw new Error("未检测到 VITE_GEMINI_API_KEY，请在 Netlify 后台的环境变量中配置您的 API Key。");
      }

      const ai = new GoogleGenAI({ 
        apiKey,
        dangerouslyAllowBrowser: true 
      });

      const prompt = `你是一个顶级的英语学术和雅思语言分析专家。请对以下英文段落进行深度结构化解析，翻译成${targetLang}。
      必须严格以纯 JSON 格式返回（绝对不要包含任何 markdown 代码块标记，如 \`\`\`json 或 \`\`\`）：
      {
        "title": "简短的文章标题提取（不超过30个字）",
        "topicCategory": "学术领域分类",
        "wordCount": 100,
        "overallSummary": "整段文章的宏观中文摘要与 PIE 结构精要",
        "readabilityLevel": "难度评估（如 IELTS Band 8.0）",
        "paragraphs": [
          {
            "paragraphIndex": 0,
            "mainIdea": "本段核心主旨",
            "headingRecommendation": "段落小标题推荐",
            "sentences": [
              {
                "id": "s-0-0",
                "sentenceIndex": 0,
                "text": "原句英文",
                "pieRole": "point",
                "pieLabel": "Point [P] • 核心观点",
                "confidence": 0.95,
                "explanation": "结构与考点解析",
                "translation": "精致地道的翻译"
              }
            ]
          }
        ],
        "vocabulary": [
          {
            "id": "v-1",
            "word": "高阶词汇",
            "phonetic": "/音标/",
            "pos": "词性",
            "cefrLevel": "C1",
            "definition": "英文释义",
            "contextSentence": "句中的原句",
            "synonyms": ["同义词"],
            "translation": "中文释义"
          }
        ],
        "collocations": [
          {
            "id": "c-1",
            "collocation": "高级词伙",
            "type": "搭配类型",
            "explanation": "搭配用法解析",
            "exampleInPassage": "例句",
            "ieltsUsageTip": "写作/阅读高频提示",
            "translation": "中文翻译"
          }
        ],
        "predictedQuestions": [
          {
            "id": "pq-1",
            "questionType": "Matching Headings",
            "description": "考点题型描述",
            "targetSentenceIndices": [0],
            "sampleQuestion": "样题示例"
          }
        ]
      }

      待分析的英文段落：
      ${text}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const responseText = response.text.trim();
      const cleanJsonStr = responseText.replace(/^```json\s*([\s\S]*?)\s*```$/, '$1').replace(/^```\s*([\s\S]*?)\s*```$/, '$1');
      
      const parsedResult = JSON.parse(cleanJsonStr);
      setAnalysisResult(parsedResult);
      setSelectedSentenceId(null);

    } catch (err: any) {
      console.error("AI 分析失败:", err);
      setErrorMessage("AI 智能分析遇到状况：" + (err.message || "请检查 API Key 配置"));
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div 
      className="relative min-h-screen w-full overflow-x-hidden bg-[#FAF9F5] text-[#2A2A2A] font-sans flex flex-col selection:bg-[#E8E4D9] selection:text-[#1A1A1A]"
      style={{ perspective: '1200px' }}
    >
      <AnimatePresence mode="wait">
        {currentView === 'landing' ? (
          <motion.div
            key="landing"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-screen flex flex-col origin-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <LandingView 
              onStart={handleStartAnalysisView} 
              onSelectPreset={handleSelectSample}
            />
          </motion.div>
        ) : (
          <motion.div
            key="analysis"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-screen flex flex-col origin-center relative text-[#2A2A2A]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div 
              className="fixed inset-0 bg-cover bg-center bg-no-repeat filter brightness-105 saturate-120 scale-105 pointer-events-none z-0"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85')`,
              }}
            />
            <div className="fixed inset-0 bg-[#FAF9F5]/85 backdrop-blur-3xl pointer-events-none z-0" />

            <FloatingPrisms3D />
            <MouseTrackingGlassLens />

            <div className="relative z-10">
              <Header
                onSelectSample={handleSelectSample}
                onResetToInput={handleReset}
                onReturnToLanding={handleReturnToLanding}
                selectedSampleId={selectedSampleId || undefined}
                targetLang={targetLang}
                setTargetLang={setTargetLang}
                isAnalyzing={isAnalyzing}
                hasResult={!!analysisResult}
              />
            </div>

            <main className="relative z-10 flex-1">
              {!analysisResult ? (
                <div className="animate-fadeIn">
                  <HeroInput
                    onAnalyze={handleAnalyzePassage}
                    onSelectSample={handleSelectSample}
                    onReturnToLanding={handleReturnToLanding}
                    isAnalyzing={isAnalyzing}
                    errorMessage={errorMessage}
                  />
                </div>
              ) : (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
                  <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#E5E0D8]/80 no-pdf" data-html2canvas-ignore="true">
                    <div className="flex items-center space-x-3 sm:space-x-5">
                      <button
                        onClick={handleReturnToLanding}
                        className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full border border-[#2A2A2A] text-xs font-bold tracking-widest uppercase text-[#2A2A2A] bg-white/80 hover:bg-[#2A2A2A] hover:text-[#F7F6F2] transition-all cursor-pointer shadow-sm"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>返回主页</span>
                      </button>
                      <span className="text-[#E5E0D8]">|</span>
                      <button
                        onClick={handleReset}
                        className="inline-flex items-center space-x-1.5 text-xs font-bold tracking-widest uppercase text-[#2A2A2A] opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <span>重新输入文章</span>
                      </button>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={handleExportPdf}
                        disabled={isExportingPdf}
                        className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full border border-[#2A2A2A] text-xs font-bold tracking-widest uppercase text-[#2A2A2A] bg-white/90 hover:bg-[#2A2A2A] hover:text-[#F7F6F2] transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95 disabled:opacity-75 disabled:cursor-wait"
                      >
                        {isExportingPdf ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin shrink-0 text-[#2A2A2A]" />
                            <span>Generating PDF...</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            <span>Export Matrix (PDF)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div id="lumina-export-matrix" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start p-2 sm:p-6 rounded-3xl bg-white/40 backdrop-blur-md border border-white/60 shadow-xl">
                    <div className="lg:col-span-8">
                      <PIEMatrixView
                        result={analysisResult}
                        selectedSentenceId={selectedSentenceId}
                        onSelectSentence={(sentence) => setSelectedSentenceId(sentence?.id || null)}
                        hoveredVocabOrCollocationWord={hoveredVocabOrCollocationWord}
                      />
                    </div>
                    <div className="lg:col-span-4">
                      <LinguisticSidePanel
                        result={analysisResult}
                        onHoverVocabOrCollocation={setHoveredVocabOrCollocationWord}
                      />
                    </div>
                  </div>
                </div>
              )}
            </main>

            <footer className="relative z-10 h-14 border-t border-[#E5E0D8] px-6 sm:px-12 flex items-center justify-between text-[9px] tracking-widest uppercase text-[#2A2A2A] opacity-40 font-semibold mt-16 bg-white/20 backdrop-blur-sm">
              <span>Lumina PIE Matrix v2.4</span>
              <span>P = Point (核心观点) • I = Illustration (阐述说明) • E = Evidence (事实论据)</span>
              <span>© 2026 Lumina Analytics</span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
