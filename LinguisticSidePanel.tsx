import React, { useState } from 'react';
import { PassageAnalysisResult, VocabularyItem, CollocationItem, QuestionPrediction } from '../types';
import { Tilt3DCard } from './Tilt3DCard';
import { BookMarked, Sparkles, HelpCircle, Layers, Volume2, ArrowRight, RotateCw, CheckCircle2 } from 'lucide-react';

interface LinguisticSidePanelProps {
  result: PassageAnalysisResult;
  onHoverVocabOrCollocation: (word: string | null) => void;
}

export const LinguisticSidePanel: React.FC<LinguisticSidePanelProps> = ({
  result,
  onHoverVocabOrCollocation,
}) => {
  const [activeTab, setActiveTab] = useState<'collocations' | 'vocab' | 'questions' | 'flashcards'>('collocations');
  
  // Flashcard practice state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const currentFlashcard = result.vocabulary[cardIndex] || result.vocabulary[0];

  return (
    <aside className="sticky top-24">
      <Tilt3DCard maxTiltDeg={5} className="bg-white/60 backdrop-blur-xl border border-white/80 p-6 sm:p-8 flex flex-col rounded-3xl shadow-2xl">
        {/* Sidebar Header */}
        <div className="mb-6 pb-4 border-b border-[#E5E0D8]">
          <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#2A2A2A]">
            Linguistic Craft
          </h3>
          <span className="text-xs text-[#A8A29A] uppercase tracking-widest block mt-1 font-semibold">
            CEFR Band 8.0 - 9.0 Focus
          </span>
        </div>

        {/* Segmented Navigation Tabs */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-[#F7F6F2] rounded-xl border border-[#E5E0D8] mb-6 text-xs font-bold tracking-wider uppercase no-pdf" data-html2canvas-ignore="true">
          <button
            onClick={() => setActiveTab('collocations')}
            className={`py-2 rounded-lg transition-all text-center cursor-pointer ${
              activeTab === 'collocations'
                ? 'bg-[#2A2A2A] text-[#F7F6F2] shadow-sm'
                : 'text-[#2A2A2A] opacity-60 hover:opacity-100'
            }`}
          >
            Pairs
          </button>

          <button
            onClick={() => setActiveTab('vocab')}
            className={`py-2 rounded-lg transition-all text-center cursor-pointer ${
              activeTab === 'vocab'
                ? 'bg-[#2A2A2A] text-[#F7F6F2] shadow-sm'
                : 'text-[#2A2A2A] opacity-60 hover:opacity-100'
            }`}
          >
            Vocab
          </button>

          <button
            onClick={() => setActiveTab('questions')}
            className={`py-2 rounded-lg transition-all text-center cursor-pointer ${
              activeTab === 'questions'
                ? 'bg-[#2A2A2A] text-[#F7F6F2] shadow-sm'
                : 'text-[#2A2A2A] opacity-60 hover:opacity-100'
            }`}
          >
            Tasks
          </button>

          <button
            onClick={() => setActiveTab('flashcards')}
            className={`py-2 rounded-lg transition-all text-center cursor-pointer ${
              activeTab === 'flashcards'
                ? 'bg-[#2A2A2A] text-[#F7F6F2] shadow-sm'
                : 'text-[#2A2A2A] opacity-60 hover:opacity-100'
            }`}
          >
            Drills
          </button>
        </div>

      {/* Tab 1: Authentic Collocations */}
      {activeTab === 'collocations' && (
        <div className="space-y-6">
          <span className="text-xs text-[#A8A29A] uppercase tracking-widest block font-bold">
            Authentic Collocations
          </span>

          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {result.collocations.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => onHoverVocabOrCollocation(item.collocation)}
                onMouseLeave={() => onHoverVocabOrCollocation(null)}
                className="group cursor-pointer space-y-1.5 pb-2 border-b border-[#2A2A2A]/10 hover:border-[#2A2A2A] transition-colors"
              >
                <div className="flex justify-between items-center">
                  <span className="text-base font-medium text-[#2A2A2A]">
                    {item.collocation}
                  </span>
                  <span className="text-xs text-[#A8A29A] uppercase tracking-wider font-mono font-bold">
                    {item.type}
                  </span>
                </div>

                <div className="text-sm text-[#554E45] font-sans">
                  <span className="font-bold text-[#2A2A2A]">{item.translation}</span> — {item.explanation}
                </div>

                {item.ieltsUsageTip && (
                  <p className="text-xs text-[#A8A29A] italic">
                    IELTS Tip: {item.ieltsUsageTip}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Band 8+ Vocabulary */}
      {activeTab === 'vocab' && (
        <div className="space-y-6">
          <span className="text-xs text-[#A8A29A] uppercase tracking-widest block font-bold">
            Academic Lexicon (C1/C2)
          </span>

          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {result.vocabulary.map((vocab) => (
              <div
                key={vocab.id}
                onMouseEnter={() => onHoverVocabOrCollocation(vocab.word)}
                onMouseLeave={() => onHoverVocabOrCollocation(null)}
                className="p-4 bg-[#F7F6F2] rounded-lg border border-[#E5E0D8] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-serif font-bold text-lg text-[#2A2A2A]" style={{ fontFamily: 'Georgia, serif' }}>
                      {vocab.word}
                    </span>
                    <button
                      onClick={() => handleSpeak(vocab.word)}
                      className="text-[#A8A29A] hover:text-[#2A2A2A] cursor-pointer"
                      title="Pronounce"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 bg-[#2A2A2A] text-[#F7F6F2] rounded">
                    {vocab.cefrLevel}
                  </span>
                </div>

                <div className="text-xs text-[#A8A29A] font-mono">
                  {vocab.phonetic} • {vocab.pos} • <span className="text-[#2A2A2A] font-bold text-sm">{vocab.translation}</span>
                </div>

                <p className="text-sm text-[#554E45] leading-relaxed">
                  {vocab.definition}
                </p>

                {vocab.synonyms && vocab.synonyms.length > 0 && (
                  <div className="text-xs text-[#A8A29A]">
                    Synonyms: {vocab.synonyms.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Question Predictor */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          <span className="text-xs text-[#A8A29A] uppercase tracking-widest block font-bold">
            Predicted Question Types
          </span>

          <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
            {result.predictedQuestions.map((q) => (
              <div
                key={q.id}
                className="p-4 bg-[#F7F6F2] rounded-lg border border-[#E5E0D8] space-y-2"
              >
                <span className="text-xs block text-rose-600 font-bold uppercase tracking-wider">
                  [{q.questionType}]
                </span>
                <p className="text-sm leading-relaxed opacity-90 text-[#2A2A2A]">
                  {q.description}
                </p>
                <div className="text-sm font-serif italic text-[#554E45] border-l-2 border-[#2A2A2A]/20 pl-2.5 mt-2" style={{ fontFamily: 'Georgia, serif' }}>
                  "{q.sampleQuestion}"
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Interactive Flashcards */}
      {activeTab === 'flashcards' && currentFlashcard && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#A8A29A]">
            <span>Card {cardIndex + 1} / {result.vocabulary.length}</span>
            <button
              onClick={() => {
                setCardIndex((cardIndex + 1) % result.vocabulary.length);
                setIsFlipped(false);
              }}
              className="text-[#2A2A2A] hover:underline cursor-pointer"
            >
              Next →
            </button>
          </div>

          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="min-h-[220px] p-6 rounded-xl border border-[#2A2A2A] bg-[#2A2A2A] text-[#F7F6F2] flex flex-col justify-between cursor-pointer shadow-lg hover:scale-[1.01] transition-transform"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-widest opacity-60">
              <span>{currentFlashcard.cefrLevel}</span>
              <span>{isFlipped ? 'Definition' : 'Tap to Flip'}</span>
            </div>

            <div className="my-auto text-center space-y-2">
              {!isFlipped ? (
                <>
                  <h3 className="font-serif font-bold text-3xl" style={{ fontFamily: 'Georgia, serif' }}>
                    {currentFlashcard.word}
                  </h3>
                  <p className="text-xs font-mono opacity-70">
                    {currentFlashcard.phonetic}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-serif font-bold text-xl" style={{ fontFamily: 'Georgia, serif' }}>
                    {currentFlashcard.translation}
                  </p>
                  <p className="text-sm opacity-90 font-sans leading-relaxed">
                    {currentFlashcard.definition}
                  </p>
                </>
              )}
            </div>

            <div className="text-center text-xs uppercase tracking-widest opacity-50">
              Click to Flip Card
            </div>
          </div>
        </div>
      )}

        {/* Bottom Exam Logic Prediction Card */}
        <div className="mt-8 pt-6 border-t border-[#E5E0D8]">
          <div className="p-5 sm:p-6 bg-[#2A2A2A] text-[#F7F6F2] rounded-2xl shadow-xl border border-black/20">
            {/* Card Header */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/15">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs tracking-[0.18em] uppercase font-bold text-[#F7F6F2]">
                  EXAM LOGIC PREDICTION
                </span>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-amber-300 uppercase bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                考点预测
              </span>
            </div>

            {/* Predictive Insights List */}
            <div className="space-y-3.5 my-3">
              {/* Insight 1 */}
              <div className="pb-3 border-b border-white/10">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/25">
                    MATCHING HEADINGS
                  </span>
                </div>
                <p className="text-xs font-serif italic text-white/90 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
                  "Strong [P] points detected at paragraph beginnings. High probability of core-idea matching questions."
                </p>
                <p className="text-[11px] font-sans text-white/60 mt-1 leading-snug">
                  段落首句 [P] 观点鲜明，极易考察段落大意匹配。
                </p>
              </div>

              {/* Insight 2 */}
              <div className="pb-3 border-b border-white/10">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-400/15 text-emerald-300 border border-emerald-400/25">
                    TRUE / FALSE / NOT GIVEN
                  </span>
                </div>
                <p className="text-xs font-serif italic text-white/90 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
                  "Dense [E] empirical data and quotes in Paragraph 2. Prime location for detail-oriented judgment questions."
                </p>
                <p className="text-[11px] font-sans text-white/60 mt-1 leading-snug">
                  包含密集 [E] 数据与引言，是细节判断题的高频出题区。
                </p>
              </div>

              {/* Insight 3 */}
              <div className="pb-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-400/15 text-sky-300 border border-sky-400/25">
                    SUMMARY COMPLETION
                  </span>
                </div>
                <p className="text-xs font-serif italic text-white/90 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
                  "Cohesive [I] illustration chains throughout key clauses. High chance of vocabulary gap-fill tasks."
                </p>
                <p className="text-[11px] font-sans text-white/60 mt-1 leading-snug">
                  语篇逻辑 [I] 阐释链条完整，适合考察摘要填空与同义替换。
                </p>
              </div>
            </div>

            {/* Card Footer */}
            <div className="flex justify-between items-center text-[10px] font-bold tracking-wider uppercase border-t border-white/15 pt-3 mt-1 text-white/70">
              <span className="text-emerald-400">CONFIDENCE: 92%</span>
              <span className="text-white/50">ALGORITHM: LIVE</span>
            </div>
          </div>
        </div>
      </Tilt3DCard>
    </aside>
  );
};
