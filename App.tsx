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
import { PassageAnalysisResult, SentenceAnalysis } from './types';
import { ArrowLeft, Download, FileText, Loader2 } from 'lucide-react';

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
        console.warn('Export element not found, using window.print()');
        window.print();
        setIsExportingPdf(false);
        return;
      }

      if (!html2pdf) {
        console.warn('html2pdf not ready, using window.print() fallback');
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
            // 1. Remove all <style> and <link> elements from clonedDoc to prevent html2canvas from parsing Tailwind v4 CSS rules containing oklab/oklch
            const styleAndLinkElements = clonedDoc.querySelectorAll('style, link[rel="stylesheet"]');
            styleAndLinkElements.forEach((el) => el.remove());

            // 2. Find live container and cloned container
            const originalContainer = document.getElementById('lumina-export-matrix') || document.getElementById('pie-matrix-export-container');
            const clonedContainer = clonedDoc.getElementById('lumina-export-matrix') || clonedDoc.getElementById('pie-matrix-export-container');

            const safeColor = (val: string, fallback = 'transparent'): string => {
              if (!val || /ok(lab|lch)/i.test(val)) return fallback;
              return val;
            };

            if (originalContainer && clonedContainer) {
              // Freeze live computed styles onto cloned nodes (getComputedStyle resolves CSS variables and oklab/oklch to standard rgb/rgba strings)
              const liveElements = [originalContainer, ...Array.from(originalContainer.querySelectorAll('*'))];
              const clonedElements = [clonedContainer, ...Array.from(clonedContainer.querySelectorAll('*'))];

              liveElements.forEach((liveNode, i) => {
                const clonedNode = clonedElements[i];
                if (liveNode instanceof HTMLElement && clonedNode instanceof HTMLElement) {
                  const cs = window.getComputedStyle(liveNode);

                  // Layout & Dimensions
                  clonedNode.style.display = cs.display;
                  clonedNode.style.flexDirection = cs.flexDirection;
                  clonedNode.style.alignItems = cs.alignItems;
                  clonedNode.style.justifyContent = cs.justifyContent;
                  clonedNode.style.gridTemplateColumns = cs.gridTemplateColumns;
                  clonedNode.style.gap = cs.gap;
                  clonedNode.style.width = cs.width;
                  clonedNode.style.height = cs.height;
                  clonedNode.style.maxWidth = cs.maxWidth;

                  // Typography & Spacing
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

                  // Resolved RGB/RGBA Colors
                  clonedNode.style.color = safeColor(cs.color, '#2A2A2A');
                  clonedNode.style.backgroundColor = safeColor(cs.backgroundColor, 'transparent');
                  clonedNode.style.borderColor = safeColor(cs.borderColor, '#E5E0D8');
                  clonedNode.style.borderTopColor = safeColor(cs.borderTopColor, '#E5E0D8');
                  clonedNode.style.borderRightColor = safeColor(cs.borderRightColor, '#E5E0D8');
                  clonedNode.style.borderBottomColor = safeColor(cs.borderBottomColor, '#E5E0D8');
                  clonedNode.style.borderLeftColor = safeColor(cs.borderLeftColor, '#E5E0D8');
                  clonedNode.style.borderWidth = cs.borderWidth;
                  clonedNode.style.borderStyle = cs.borderStyle;

                  // Reset unsupported transforms/filters for clean PDF rendering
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

            // 3. Final sanity pass across all elements in clonedDoc to scrub any leftover oklab/oklch strings
            const allNodes = clonedDoc.querySelectorAll('*');
            allNodes.forEach((node) => {
              if (node instanceof HTMLElement) {
                const styleAttr = node.getAttribute('style');
                if (styleAttr && /ok(lab|lch)/i.test(styleAttr)) {
                  node.setAttribute('style', styleAttr.replace(/ok(lab|lch)\s*\([^)]*\)/gi, '#2a2a2a'));
                }
              }
            });
          }
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };

      const pdfWorker = html2pdf().set(opt).from(element);

      // 1. Primary method: html2pdf save
      await pdfWorker.save('Lumina_PIE_Analysis.pdf');

      // 2. Programmatic local browser download trigger via Blob URL
      try {
        const pdfBlob = await pdfWorker.output('blob');
        if (pdfBlob) {
          const blobUrl = URL.createObjectURL(pdfBlob);

          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = 'Lumina_PIE_Analysis.pdf';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          if (window.self !== window.top) {
            window.open(blobUrl, '_blank');
          }

          setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);
        }
      } catch (blobErr) {
        console.warn('Programmatic blob trigger notice:', blobErr);
      }
    } catch (err) {
      console.error('PDF export failed, triggering print fallback:', err);
      window.print();
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Handle transitioning from Landing View to Analysis View
  const handleStartAnalysisView = () => {
    setCurrentView('analysis');
  };

  // Handle selecting a precomputed sample passage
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

  // Reset back to input screen in Analysis View
  const handleReset = () => {
    setAnalysisResult(null);
    setSelectedSampleId(null);
    setSelectedSentenceId(null);
    setErrorMessage(null);
  };

  // Return to Landing View
  const handleReturnToLanding = () => {
    setCurrentView('landing');
    setAnalysisResult(null);
    setSelectedSampleId(null);
  };

  // Local heuristic fallback generator if backend API is offline or without key
  const createFallbackAnalysis = (text: string): PassageAnalysisResult => {
    const rawParagraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
    const formattedParagraphs = (rawParagraphs.length > 0 ? rawParagraphs : [text]).map((pText, pIndex) => {
      // Split paragraph into sentences
      const rawSentences = pText.match(/[^.!?]+[.!?]+/g) || [pText];
      
      const sentences: SentenceAnalysis[] = rawSentences.map((sText, sIndex) => {
        const trimmed = sText.trim();
        // Determine role based on position or heuristics
        let role: 'point' | 'illustration' | 'evidence' = 'illustration';
        let label = 'Illustration [I] • 阐述说明';
        
        if (sIndex === 0) {
          role = 'point';
          label = 'Point [P] • 核心观点';
        } else if (/\b(for example|such as|for instance|specifically|trials|data|percent|demonstrate|show|indicate|excavation|century|year|\d+)\b/i.test(trimmed)) {
          role = 'evidence';
          label = 'Evidence [E] • 事实论据';
        }

        return {
          id: `s-${pIndex}-${sIndex}`,
          sentenceIndex: sIndex,
          text: trimmed,
          pieRole: role,
          pieLabel: label,
          confidence: 0.9,
          explanation: `Analyzed as ${role.toUpperCase()} based on structural position and academic discourse indicators.`,
          translation: `[Trans]: ${trimmed}`,
          vocabularyIds: [],
          collocationIds: []
        };
      });

      return {
        paragraphIndex: pIndex,
        mainIdea: `Core theme of Paragraph ${pIndex + 1}`,
        headingRecommendation: `Paragraph ${pIndex + 1}: Main Structural Theme`,
        sentences
      };
    });

    const wordCount = text.trim().split(/\s+/).length;

    return {
      title: text.substring(0, 45).trim() + '...',
      topicCategory: 'Academic Discourse',
      wordCount,
      overallSummary: 'Comprehensive structural deconstruction of the provided reading passage into core argument claims (Point • 核心观点), supporting mechanisms (Illustration • 阐述说明), and empirical evidence (Evidence • 事实论据).',
      readabilityLevel: 'IELTS Band 8.0 (Academic)',
      paragraphs: formattedParagraphs,
      vocabulary: [
        {
          id: 'v-fallback-1',
          word: 'transformative',
          phonetic: '/trænsˈfɔːrmətɪv/',
          pos: 'adjective',
          cefrLevel: 'C1',
          definition: 'Causing a marked change in someone or something for the better.',
          contextSentence: text.substring(0, 100),
          synonyms: ['revolutionary', 'profound'],
          translation: '具有变革意义的'
        },
        {
          id: 'v-fallback-2',
          word: 'substantial',
          phonetic: '/səbˈstænʃl/',
          pos: 'adjective',
          cefrLevel: 'C1',
          definition: 'Of considerable importance, size, or value.',
          contextSentence: text.substring(0, 100),
          synonyms: ['significant', 'considerable'],
          translation: '大量的；实质性的'
        }
      ],
      collocations: [
        {
          id: 'c-fallback-1',
          collocation: 'empirical evidence',
          type: 'Adjective + Noun',
          explanation: 'Information acquired by observation or experimentation.',
          exampleInPassage: text.substring(0, 80),
          ieltsUsageTip: 'High-frequency collocation for Task 2 essays.',
          translation: '实证证据'
        }
      ],
      predictedQuestions: [
        {
          id: 'pq-f1',
          questionType: 'Matching Headings',
          description: 'Identify the primary theme of each paragraph section.',
          targetSentenceIndices: [0],
          sampleQuestion: 'Which heading best summarizes Paragraph 1?'
        }
      ]
    };
  };

  // Handle custom passage analysis request via server API
  const handleAnalyzePassage = async (text: string) => {
    setIsAnalyzing(true);
    setErrorMessage(null);
    setSelectedSampleId(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, targetLang }),
      });

      const data = await response.json();

      if (response.ok && data.success && data.result) {
        setAnalysisResult(data.result);
        setSelectedSentenceId(null);
      } else {
        // Fallback to local heuristic analyzer if API key is not present or error
        console.warn("Using local heuristic parser:", data.error);
        const fallback = createFallbackAnalysis(text);
        setAnalysisResult(fallback);
      }
    } catch (err: any) {
      console.warn("Network issue, defaulting to local analysis:", err);
      const fallback = createFallbackAnalysis(text);
      setAnalysisResult(fallback);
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
            {/* BACKGROUND LAYER 1: Nature Landscape Image underneath for visual continuity with Landing Page */}
            <div 
              className="fixed inset-0 bg-cover bg-center bg-no-repeat filter brightness-105 saturate-120 scale-105 pointer-events-none z-0"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85')`,
              }}
            />

            {/* BACKGROUND LAYER 2: Heavy Frosted Glass Overlay ("Transparent Parchment Floating over Nature") */}
            <div className="fixed inset-0 bg-[#FAF9F5]/85 backdrop-blur-3xl pointer-events-none z-0" />

            {/* Dynamic 3D Floating Prisms Background */}
            <FloatingPrisms3D />

            {/* 3D Mouse-Tracking Refractive Glass Lens Background */}
            <MouseTrackingGlassLens />

            {/* Top Navigation Header */}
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

            {/* Main Analysis View Container */}
            <main className="relative z-10 flex-1">
              {!analysisResult ? (
                /* Sub-View A: Input Section */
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
                /* Sub-View B: Editorial PIE Matrix & Linguistic Side Panel */
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
                  
                  {/* Top Navigation Toolbar (Excluded from PDF) */}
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
                        title="Generate high-quality PDF of analysis results"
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

                  {/* Split Editorial Layout - Targeted for PDF Export */}
                  <div id="lumina-export-matrix" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start p-2 sm:p-6 rounded-3xl bg-white/40 backdrop-blur-md border border-white/60 shadow-xl">
                    {/* Left Main Article Canvas (PIE Matrix) */}
                    <div className="lg:col-span-8">
                      <PIEMatrixView
                        result={analysisResult}
                        selectedSentenceId={selectedSentenceId}
                        onSelectSentence={(sentence) => setSelectedSentenceId(sentence?.id || null)}
                        hoveredVocabOrCollocationWord={hoveredVocabOrCollocationWord}
                      />
                    </div>

                    {/* Right Sidebar (Linguistic Craft) */}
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

            {/* Clean Minimalist Theme Footer */}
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

