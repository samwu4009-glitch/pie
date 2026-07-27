import React, { useState } from 'react';
import { GlassPrism3D } from './GlassPrism3D';
import { Tilt3DCard } from './Tilt3DCard';
import { SAMPLE_PASSAGES } from '../data/samplePassages';
import { Sparkles, ArrowRight, BookOpen, AlertCircle, ArrowLeft } from 'lucide-react';

interface HeroInputProps {
  onAnalyze: (text: string) => void;
  onSelectSample?: (sampleId: string) => void;
  onReturnToLanding?: () => void;
  isAnalyzing: boolean;
  errorMessage?: string | null;
}

export const HeroInput: React.FC<HeroInputProps> = ({
  onAnalyze,
  onReturnToLanding,
  isAnalyzing,
  errorMessage,
}) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onAnalyze(inputText);
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* BACKGROUND LAYER: Nature Landscape Image underneath with frosted glass parchment overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat filter brightness-105 saturate-120 scale-105 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85')`,
        }}
      />
      {/* Heavy Frosted Glass Overlay (Transparent Parchment over nature) */}
      <div className="absolute inset-0 bg-[#FAF9F5]/85 backdrop-blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Main Editorial Form Container wrapped in 3D Tilt */}
        <div className="lg:col-span-8">
          <Tilt3DCard maxTiltDeg={4} className="p-8 sm:p-10 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-2xl space-y-8">
            
            {/* Back to Landing Button & Eyebrow Label */}
            <div className="space-y-3">
              {onReturnToLanding && (
                <div>
                  <button
                    onClick={onReturnToLanding}
                    className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold tracking-widest uppercase text-[#2A2A2A] opacity-70 hover:opacity-100 transition-opacity cursor-pointer group"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>返回主页 (Landing Page)</span>
                  </button>
                </div>
              )}

              <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#A8A29A] block">
                Structure Visualization & Deconstruction
              </span>
              <h1 className="text-4xl sm:text-6xl font-serif leading-[1.1] text-[#2A2A2A]" style={{ fontFamily: 'Georgia, serif' }}>
                The PIE Framework
              </h1>
            </div>

            <p className="text-lg sm:text-xl md:text-2xl text-[#554E45] font-serif leading-relaxed max-w-2xl font-light" style={{ fontFamily: 'Georgia, serif' }}>
              Deconstruct academic reading passages into Point, Illustration, and Evidence. Uncover Band 8+ collocations, contextual translations, and predicted question logic in a clean, minimalist reading canvas.
            </p>

            {/* Form Area */}
            <form onSubmit={handleSubmit} className="space-y-6 pt-2">
              <div className="relative group">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste any IELTS Academic reading passage or complex text here..."
                  rows={7}
                  disabled={isAnalyzing}
                  className="w-full bg-[#FAF9F5]/90 backdrop-blur-md text-[#2A2A2A] font-serif text-xl sm:text-2xl p-6 border border-[#E5E0D8] focus:border-[#2A2A2A] focus:outline-none transition-all duration-300 resize-none rounded-2xl placeholder:text-[#A8A29A] placeholder:italic shadow-inner leading-relaxed"
                  style={{ fontFamily: 'Georgia, serif' }}
                />
                <div className="absolute bottom-4 right-5 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#A8A29A]">
                  {inputText.trim() ? `${inputText.trim().split(/\s+/).length} words` : 'Empty'}
                </div>
              </div>

              {errorMessage && (
                <div className="flex items-start space-x-2 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={!inputText.trim() || isAnalyzing}
                  className={`px-10 py-4 border border-[#2A2A2A] rounded-full text-xs sm:text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-lg ${
                    isAnalyzing
                      ? 'bg-[#2A2A2A] text-[#F7F6F2] opacity-80 cursor-wait'
                      : !inputText.trim()
                      ? 'bg-transparent text-[#A8A29A] border-[#E5E0D8] cursor-not-allowed'
                      : 'bg-[#2A2A2A] text-[#F7F6F2] hover:bg-black hover:scale-105'
                  }`}
                >
                  {isAnalyzing ? (
                    <span className="flex items-center space-x-2">
                      <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      <span>Analyzing Passage...</span>
                    </span>
                  ) : (
                    'Analyze Passage'
                  )}
                </button>

                <span className="text-xs sm:text-sm tracking-wider uppercase text-[#A8A29A] font-bold">
                  Instant structural & vocabulary matrix
                </span>
              </div>
            </form>
          </Tilt3DCard>
        </div>

        {/* Minimalist Side Info Card wrapped in 3D Tilt */}
        <div className="hidden lg:col-span-4 lg:flex flex-col justify-center items-center relative">
          <Tilt3DCard maxTiltDeg={8} className="p-8 bg-[#2A2A2A] text-[#F7F6F2] rounded-3xl shadow-2xl max-w-xs space-y-6 w-full border border-white/10">
            <div>
              <span className="text-xs tracking-widest uppercase opacity-60 mb-2 block font-bold">Lumina Intelligence</span>
              <h4 className="font-serif italic text-xl leading-snug" style={{ fontFamily: 'Georgia, serif' }}>
                "High-scoring IELTS candidates identify argument hierarchy instantly."
              </h4>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10 text-xs sm:text-sm">
              <div>
                <span className="text-rose-300 font-bold tracking-wider uppercase block text-xs mb-1">[P] Point Intensity</span>
                <p className="opacity-80 leading-relaxed font-sans text-xs sm:text-sm">Core thesis assertions and topic claims.</p>
              </div>

              <div>
                <span className="text-teal-300 font-bold tracking-wider uppercase block text-xs mb-1">[I] Illustrative Detail</span>
                <p className="opacity-80 leading-relaxed font-sans text-xs sm:text-sm">Theoretical explanations and mechanisms.</p>
              </div>

              <div>
                <span className="text-amber-300 font-bold tracking-wider uppercase block text-xs mb-1">[E] Evidence Strength</span>
                <p className="opacity-80 leading-relaxed font-sans text-xs sm:text-sm">Empirical metrics, study dates, and trial data.</p>
              </div>
            </div>
          </Tilt3DCard>
        </div>

      </div>
    </section>
  );
};
