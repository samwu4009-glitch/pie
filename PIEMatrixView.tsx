import React, { useState } from 'react';
import { PassageAnalysisResult, SentenceAnalysis, PIERole } from '../types';
import { Eye, Filter, Sparkles, BookOpen, ChevronRight, X, Volume2, Layers } from 'lucide-react';

interface PIEMatrixViewProps {
  result: PassageAnalysisResult;
  selectedSentenceId: string | null;
  onSelectSentence: (sentence: SentenceAnalysis | null) => void;
  hoveredVocabOrCollocationWord: string | null;
}

export const PIEMatrixView: React.FC<PIEMatrixViewProps> = ({
  result,
  selectedSentenceId,
  onSelectSentence,
  hoveredVocabOrCollocationWord,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'point' | 'illustration' | 'evidence'>('all');
  const [showBilingual, setShowBilingual] = useState(false);
  const [hoveredSentenceId, setHoveredSentenceId] = useState<string | null>(null);
  const [hoveredRoleTag, setHoveredRoleTag] = useState<'point' | 'illustration' | 'evidence' | null>(null);
  const [expandedSentenceIds, setExpandedSentenceIds] = useState<Set<string>>(new Set());

  const toggleExpandSentence = (sentenceId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSentenceIds(prev => {
      const next = new Set(prev);
      if (next.has(sentenceId)) {
        next.delete(sentenceId);
      } else {
        next.add(sentenceId);
      }
      return next;
    });
  };

  // Helper to generate dynamic linguistic breakdown for deep dive panel
  const getSentenceLinguisticBreakdown = (sentence: SentenceAnalysis) => {
    const matchedVocab = result.vocabulary.filter(
      v => (sentence.vocabularyIds && sentence.vocabularyIds.includes(v.id)) || sentence.text.toLowerCase().includes(v.word.toLowerCase())
    );
    const matchedCollocations = result.collocations.filter(
      c => (sentence.collocationIds && sentence.collocationIds.includes(c.id)) || sentence.text.toLowerCase().includes(c.collocation.toLowerCase())
    );

    const text = sentence.text;
    let grammarNotes = '';
    if (/which|that|who|where|whom/i.test(text)) {
      grammarNotes = '主从复合句（Complex Sentence）：包含限定/非限定性定语从句，精准修饰主语或先行词，提高学术信息嵌入密度。';
    } else if (/although|whereas|while|despite|in spite of|even if/i.test(text)) {
      grammarNotes = '让步状语从句（Concession Clause）：通过对比主从句观点，体现学术论述的严谨性与双向思考。';
    } else if (/furthermore|moreover|consequently|therefore|thus|hence|accordingly/i.test(text)) {
      grammarNotes = '逻辑承递句（Compound Logic）：运用高阶副词/连接词衔接前后语篇，强化文章逻辑流（Coherence & Cohesion）。';
    } else if (/(\d+%|\d{4}|percent|million|billion|study|researchers|found|indicated)/i.test(text)) {
      grammarNotes = '客观事实说明句（Empirical Evidence）：结合具体量化数据或研究主体，采用第三人称客观视角提高说服力。';
    } else {
      grammarNotes = '主谓宾学术句式（Academic Clause）：动名词/抽象名词作主语，结合被动语态与严谨的时态搭配。';
    }

    const collocationsList = matchedCollocations.map(c => `${c.collocation} (${c.translation})`);

    return {
      grammarNotes,
      vocabulary: matchedVocab,
      collocations: matchedCollocations,
      collocationsList,
    };
  };

  // Helper to determine highlight styles based on PIE role in Clean Minimalism
  const getPieStyle = (role: PIERole, isHovered: boolean, isSelected: boolean) => {
    switch (role) {
      case 'point':
        return {
          bg: isSelected ? 'bg-rose-200/90 ring-2 ring-rose-400' : isHovered ? 'bg-rose-100/90' : 'bg-rose-100/80 border-b-2 border-rose-300',
          badge: 'bg-rose-700 text-white',
          border: 'border-l-2 border-rose-400',
          textColor: 'text-[#2A2A2A]',
          label: 'Point [P] • 核心观点'
        };
      case 'illustration':
        return {
          bg: isSelected ? 'bg-teal-200/90 ring-2 ring-teal-400' : isHovered ? 'bg-teal-100/90' : 'bg-teal-50/80 border-b-2 border-teal-300',
          badge: 'bg-teal-800 text-white',
          border: 'border-l-2 border-teal-400',
          textColor: 'text-[#2A2A2A]',
          label: 'Illustration [I] • 阐述说明'
        };
      case 'evidence':
        return {
          bg: isSelected ? 'bg-amber-200/90 ring-2 ring-amber-400' : isHovered ? 'bg-amber-100/90' : 'bg-amber-50/80 border-b-2 border-amber-300',
          badge: 'bg-amber-800 text-white',
          border: 'border-l-2 border-amber-400',
          textColor: 'text-[#2A2A2A]',
          label: 'Evidence [E] • 事实论据'
        };
      default:
        return {
          bg: 'bg-transparent',
          badge: 'bg-[#A8A29A] text-white',
          border: 'border-l-2 border-[#E5E0D8]',
          textColor: 'text-[#2A2A2A]',
          label: 'Transition'
        };
    }
  };

  // Find currently selected sentence
  const selectedSentence = result.paragraphs
    .flatMap(p => p.sentences)
    .find(s => s.id === selectedSentenceId);

  // Helper to check if a sentence matches hover word
  const sentenceContainsHoveredWord = (sentenceText: string) => {
    if (!hoveredVocabOrCollocationWord) return false;
    return sentenceText.toLowerCase().includes(hoveredVocabOrCollocationWord.toLowerCase());
  };

  // Calculate ratios for the structure indicators
  const totalSentences = result.paragraphs.flatMap(p => p.sentences);
  const pointCount = totalSentences.filter(s => s.pieRole === 'point').length || 1;
  const illustrationCount = totalSentences.filter(s => s.pieRole === 'illustration').length || 1;
  const evidenceCount = totalSentences.filter(s => s.pieRole === 'evidence').length || 1;
  const maxCount = Math.max(pointCount, illustrationCount, evidenceCount, totalSentences.length);

  const pointPercent = Math.min(100, Math.round((pointCount / totalSentences.length) * 200 + 40));
  const illustrationPercent = Math.min(100, Math.round((illustrationCount / totalSentences.length) * 180 + 35));
  const evidencePercent = Math.min(100, Math.round((evidenceCount / totalSentences.length) * 220 + 45));

  return (
    <div className="space-y-10">
      {/* Passage Header / Title Section */}
      <div className="space-y-4 pb-8 border-b border-[#E5E0D8]">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold tracking-widest uppercase text-[#A8A29A]">
          <div className="flex items-center space-x-2">
            <span className="text-[#2A2A2A]">{result.topicCategory}</span>
            <span>•</span>
            <span>{result.wordCount} words</span>
            <span>•</span>
            <span>{result.readabilityLevel}</span>
          </div>
          
          <button
            onClick={() => setShowBilingual(!showBilingual)}
            className="px-4 py-1.5 border border-[#2A2A2A] rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#2A2A2A] hover:text-[#F7F6F2] transition-all cursor-pointer shadow-xs"
          >
            {showBilingual ? 'Hide Translations' : 'Bilingual View'}
          </button>
        </div>

        <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#A8A29A] block pt-2">
          Structure Visualization
        </span>

        <h1 className="text-4xl sm:text-5xl font-serif leading-[1.1] text-[#2A2A2A]" style={{ fontFamily: 'Georgia, serif' }}>
          {result.title}
        </h1>

        <p className="text-xl sm:text-2xl text-[#554E45] font-serif italic border-l-2 border-[#2A2A2A]/20 pl-5 py-2 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
          "{result.overallSummary}"
        </p>
      </div>

      {/* PIE Filter Matrix Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl bg-white/60 border border-[#E5E0D8] shadow-xs no-pdf" data-html2canvas-ignore="true">
        <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#A8A29A]">
          Filter Focus (Hover tag for 3D highlight):
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setActiveFilter('all')}
            onMouseEnter={() => setHoveredRoleTag(null)}
            onMouseLeave={() => setHoveredRoleTag(null)}
            className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#2A2A2A] text-[#F7F6F2]'
                : 'bg-transparent text-[#2A2A2A] border border-[#E5E0D8] hover:border-[#2A2A2A]'
            }`}
          >
            All Elements
          </button>

          <button
            onClick={() => setActiveFilter('point')}
            onMouseEnter={() => setHoveredRoleTag('point')}
            onMouseLeave={() => setHoveredRoleTag(null)}
            className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all border cursor-pointer ${
              activeFilter === 'point' || hoveredRoleTag === 'point'
                ? 'bg-rose-700 text-white border-rose-700 shadow-md scale-105'
                : 'bg-rose-50/80 text-rose-900 border-rose-200 hover:bg-rose-100'
            }`}
          >
            Point [P] • 核心观点
          </button>

          <button
            onClick={() => setActiveFilter('illustration')}
            onMouseEnter={() => setHoveredRoleTag('illustration')}
            onMouseLeave={() => setHoveredRoleTag(null)}
            className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all border cursor-pointer ${
              activeFilter === 'illustration' || hoveredRoleTag === 'illustration'
                ? 'bg-teal-800 text-white border-teal-800 shadow-md scale-105'
                : 'bg-teal-50/80 text-teal-900 border-teal-200 hover:bg-teal-100'
            }`}
          >
            Illustration [I] • 阐述说明
          </button>

          <button
            onClick={() => setActiveFilter('evidence')}
            onMouseEnter={() => setHoveredRoleTag('evidence')}
            onMouseLeave={() => setHoveredRoleTag(null)}
            className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all border cursor-pointer ${
              activeFilter === 'evidence' || hoveredRoleTag === 'evidence'
                ? 'bg-amber-800 text-white border-amber-800 shadow-md scale-105'
                : 'bg-amber-50/80 text-amber-900 border-amber-200 hover:bg-amber-100'
            }`}
          >
            Evidence [E] • 事实论据
          </button>
        </div>
      </div>

      {/* Reading Passage Text Canvas with Georgia Serif typography */}
      <div className="space-y-10 font-serif text-2xl text-[#2A2A2A] leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
        {result.paragraphs.map((paragraph, pIndex) => (
          <div 
            key={pIndex} 
            className="p-6 sm:p-8 rounded-2xl bg-white/50 border border-[#E5E0D8] space-y-5 relative shadow-xs"
          >
            {/* Paragraph Header */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold tracking-widest uppercase text-[#A8A29A] border-b border-[#E5E0D8] pb-3">
              <span>Paragraph {pIndex + 1}</span>
              <span className="normal-case font-serif italic text-sm sm:text-base text-[#554E45]">
                {paragraph.headingRecommendation || paragraph.mainIdea}
              </span>
            </div>

            {/* Paragraph Sentences */}
            <div className="space-y-4">
              {paragraph.sentences.map((sentence) => {
                const isMatchingFilter = activeFilter === 'all' || sentence.pieRole === activeFilter;
                const isHovered = hoveredSentenceId === sentence.id;
                const isSelected = selectedSentenceId === sentence.id;
                const matchesHoverRole = hoveredRoleTag !== null && sentence.pieRole === hoveredRoleTag;
                const matchesHoverVocab = sentenceContainsHoveredWord(sentence.text);
                const style = getPieStyle(sentence.pieRole, isHovered, isSelected);

                const isMuted = (hoveredSentenceId !== null && !isHovered && !isSelected) || (hoveredRoleTag !== null && !matchesHoverRole);
                const isExpanded = expandedSentenceIds.has(sentence.id);
                const breakdown = getSentenceLinguisticBreakdown(sentence);

                return (
                  <div
                    key={sentence.id}
                    onMouseEnter={() => setHoveredSentenceId(sentence.id)}
                    onMouseLeave={() => setHoveredSentenceId(null)}
                    onClick={() => onSelectSentence(isSelected ? null : sentence)}
                    className={`relative p-5 sm:p-6 rounded-xl transition-all duration-300 cursor-pointer ${
                      style.border
                    } ${
                      style.bg
                    } ${
                      matchesHoverRole
                        ? sentence.pieRole === 'point'
                          ? 'ring-2 ring-rose-500 bg-rose-200/90 shadow-2xl scale-[1.02] z-20 animate-pulse'
                          : sentence.pieRole === 'illustration'
                          ? 'ring-2 ring-teal-500 bg-teal-200/90 shadow-2xl scale-[1.02] z-20 animate-pulse'
                          : 'ring-2 ring-amber-500 bg-amber-200/90 shadow-2xl scale-[1.02] z-20 animate-pulse'
                        : ''
                    } ${
                      isMuted ? 'opacity-30 blur-[0.2px]' : 'opacity-100'
                    } ${
                      matchesHoverVocab ? 'ring-2 ring-[#2A2A2A] bg-yellow-100/90' : ''
                    } ${
                      !isMatchingFilter ? 'opacity-25 grayscale' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2.5 flex-1">
                        <div className="flex items-center space-x-3 font-sans">
                          <span className={`text-xs uppercase font-bold px-2.5 py-0.5 rounded tracking-wider ${style.badge}`}>
                            {style.label}
                          </span>
                          <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#A8A29A]">
                            {sentence.pieLabel}
                          </span>
                        </div>

                        {/* English Passage Sentence */}
                        <p className={`font-serif text-2xl sm:text-3xl leading-relaxed ${style.textColor}`} style={{ fontFamily: 'Georgia, serif' }}>
                          {sentence.text}
                        </p>

                        {/* Contextual Translation */}
                        {(showBilingual || isSelected) && (
                          <p className="font-sans text-sm sm:text-base text-[#554E45] pt-3 border-t border-black/10 italic">
                            {sentence.translation}
                          </p>
                        )}
                      </div>

                      {/* Accordion Chevron Trigger Button */}
                      <button
                        onClick={(e) => toggleExpandSentence(sentence.id, e)}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full border border-[#2A2A2A]/20 bg-white/80 hover:bg-[#2A2A2A] hover:text-white text-[11px] font-bold uppercase tracking-wider text-[#2A2A2A] transition-all cursor-pointer shrink-0 mt-1 shadow-xs hover:scale-105"
                        title="Toggle Deep Dive Breakdown"
                      >
                        <span className="hidden sm:inline">Deep Dive</span>
                        <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? 'rotate-90' : ''
                        }`} />
                      </button>
                    </div>

                    {/* Expanded Deep Dive Accordion Panel */}
                    {isExpanded && (
                      <div 
                        onClick={(e) => e.stopPropagation()} 
                        className="mt-5 pt-5 border-t border-[#E5E0D8] space-y-4 font-sans bg-[#FAF9F5]/90 rounded-xl p-5 border border-[#E5E0D8]/80 shadow-inner transition-all duration-300 animate-fadeIn"
                      >
                        <div className="flex items-center justify-between pb-3 border-b border-[#E5E0D8]">
                          <div className="flex items-center space-x-2">
                            <Sparkles className="w-4 h-4 text-amber-600" />
                            <span className="text-xs font-bold tracking-[0.15em] uppercase text-[#2A2A2A]">
                              Linguistic Deep Dive • 句型与语言精析
                            </span>
                          </div>
                          <span className="text-[11px] font-bold tracking-widest uppercase text-[#A8A29A]">
                            CEFR Band 8.5+ Insight
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                          {/* 1. Grammar Breakdown (语法拆解) */}
                          <div className="p-4 rounded-lg bg-white/90 border border-[#E5E0D8] space-y-2">
                            <div className="flex items-center space-x-2 text-rose-800 font-bold uppercase tracking-wider text-xs">
                              <Layers className="w-3.5 h-3.5 text-rose-600" />
                              <span>Grammar Breakdown (语法拆解)</span>
                            </div>
                            <p className="text-[#4A453E] leading-relaxed font-sans font-medium">
                              {breakdown.grammarNotes}
                            </p>
                          </div>

                          {/* 2. Key Verbs & Collocations (核心动词与搭配) */}
                          <div className="p-4 rounded-lg bg-white/90 border border-[#E5E0D8] space-y-2">
                            <div className="flex items-center space-x-2 text-teal-800 font-bold uppercase tracking-wider text-xs">
                              <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                              <span>Key Verbs & Collocations (核心动词与搭配)</span>
                            </div>
                            {breakdown.collocations.length > 0 ? (
                              <div className="space-y-2">
                                {breakdown.collocations.map(col => (
                                  <div key={col.id} className="text-[#3A352F] pb-1 border-b border-gray-100 last:border-0">
                                    <span className="font-bold text-teal-900 block">{col.collocation}</span>
                                    <span className="text-xs text-[#7A756E] block">{col.translation} ({col.type})</span>
                                    <span className="text-[11px] text-[#A8A29A] italic block">Tip: {col.ieltsUsageTip}</span>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="space-y-1 text-[#4A453E] leading-relaxed">
                                {breakdown.collocationsList.length > 0 ? (
                                  breakdown.collocationsList.map((col, idx) => (
                                    <div key={idx} className="font-medium text-teal-950">{col}</div>
                                  ))
                                ) : (
                                  <p className="text-[#7A756E]">Academic predicate verbs and contextual noun collocations.</p>
                                )}
                              </div>
                            )}
                          </div>

                          {/* 3. Band 8+ Expressions (高阶表达) */}
                          <div className="p-4 rounded-lg bg-white/90 border border-[#E5E0D8] space-y-2">
                            <div className="flex items-center space-x-2 text-amber-800 font-bold uppercase tracking-wider text-xs">
                              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                              <span>Band 8+ Expressions (高阶表达)</span>
                            </div>
                            {breakdown.vocabulary.length > 0 ? (
                              <div className="space-y-2">
                                {breakdown.vocabulary.map(v => (
                                  <div key={v.id} className="text-[#3A352F] pb-1 border-b border-gray-100 last:border-0">
                                    <div className="flex items-center justify-between">
                                      <span className="font-bold text-amber-950">{v.word}</span>
                                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900">{v.cefrLevel}</span>
                                    </div>
                                    <span className="text-xs text-[#7A756E] block">{v.translation} ({v.pos})</span>
                                    {v.synonyms && v.synonyms.length > 0 && (
                                      <span className="text-[11px] text-[#8A857E] block italic">Synonyms: {v.synonyms.join(', ')}</span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="space-y-1 text-[#4A453E]">
                                <p className="font-medium text-amber-950 italic">
                                  "{sentence.pieRole === 'point' ? 'Demonstrates advanced stance-taking and argumentative precision.' : sentence.pieRole === 'illustration' ? 'Employs refined conceptual elaboration for C1/C2 clarity.' : 'Presents empirical substantiation with precise academic phrasing.'}"
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Structural Metric Progress Bars directly matching design theme */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#E5E0D8] pt-10">
        <div className="flex flex-col space-y-1.5">
          <span className="text-xs uppercase tracking-wider text-[#A8A29A] font-bold">Point Intensity</span>
          <div className="h-1.5 w-36 sm:w-48 bg-[#E5E0D8] rounded-full overflow-hidden">
            <div className="h-1.5 bg-rose-400 transition-all duration-500" style={{ width: `${pointPercent}%` }} />
          </div>
        </div>

        <div className="flex flex-col space-y-1.5">
          <span className="text-xs uppercase tracking-wider text-[#A8A29A] font-bold">Illustrative Detail</span>
          <div className="h-1.5 w-36 sm:w-48 bg-[#E5E0D8] rounded-full overflow-hidden">
            <div className="h-1.5 bg-teal-400 transition-all duration-500" style={{ width: `${illustrationPercent}%` }} />
          </div>
        </div>

        <div className="flex flex-col space-y-1.5">
          <span className="text-xs uppercase tracking-wider text-[#A8A29A] font-bold">Evidence Strength</span>
          <div className="h-1.5 w-36 sm:w-48 bg-[#E5E0D8] rounded-full overflow-hidden">
            <div className="h-1.5 bg-amber-400 transition-all duration-500" style={{ width: `${evidencePercent}%` }} />
          </div>
        </div>
      </div>

      {/* Selected Sentence Inspector Modal */}
      {selectedSentence && (
        <div className="fixed bottom-6 left-4 right-4 max-w-3xl mx-auto z-50 bg-[#2A2A2A] text-[#F7F6F2] rounded-2xl p-7 shadow-2xl animate-slideUp border border-[#E5E0D8]/20">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded bg-white/15 text-[#F7F6F2]">
                Inspector
              </span>
              <span className="text-xs font-bold uppercase tracking-widest opacity-70">
                {selectedSentence.pieLabel}
              </span>
            </div>
            <button
              onClick={() => onSelectSentence(null)}
              className="text-xs sm:text-sm text-[#A8A29A] hover:text-white cursor-pointer font-bold"
            >
              ✕ 关闭
            </button>
          </div>

          <div className="mt-4 space-y-4">
            <p className="font-serif text-xl sm:text-2xl leading-relaxed italic" style={{ fontFamily: 'Georgia, serif' }}>
              "{selectedSentence.text}"
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm sm:text-base pt-4 border-t border-white/10 font-sans">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-rose-300 block mb-1">
                  Logical PIE Mechanism:
                </span>
                <p className="opacity-90 leading-relaxed">
                  {selectedSentence.explanation}
                </p>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-teal-300 block mb-1">
                  Contextual Gloss:
                </span>
                <p className="opacity-90 italic leading-relaxed">
                  {selectedSentence.translation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
