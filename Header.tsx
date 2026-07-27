import React, { useState } from 'react';
import { BookOpen, Sparkles, HelpCircle, Layers, Globe, RotateCcw } from 'lucide-react';
import { SAMPLE_PASSAGES } from '../data/samplePassages';

interface HeaderProps {
  onSelectSample?: (sampleId: string) => void;
  onResetToInput: () => void;
  onReturnToLanding?: () => void;
  selectedSampleId?: string;
  targetLang: string;
  setTargetLang: (lang: string) => void;
  isAnalyzing: boolean;
  hasResult: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onResetToInput,
  onReturnToLanding,
  targetLang,
  setTargetLang,
  isAnalyzing,
  hasResult,
}) => {
  const [showLegendModal, setShowLegendModal] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-20 px-4 sm:px-8 lg:px-12 flex items-center justify-between border-b border-[#E5E0D8] bg-[#F7F6F2]/80 backdrop-blur-md transition-all duration-300">
      {/* Brand Section & Home Return */}
      <div className="flex items-center space-x-6">
        <button 
          onClick={onReturnToLanding || onResetToInput}
          className="group flex items-center space-x-3 focus:outline-none cursor-pointer"
          title="Lumina PIE - 返回主页"
        >
          <div className="w-4.5 h-4.5 bg-[#2A2A2A] rounded-sm transition-transform group-hover:scale-110" />
          <div className="flex flex-col text-left">
            <span className="text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-[#2A2A2A]">
              Lumina PIE
            </span>
            <span className="text-[10px] sm:text-xs font-medium tracking-widest uppercase opacity-50 text-[#2A2A2A] hidden sm:block">
              IELTS Decoding Engine
            </span>
          </div>
        </button>

        {onReturnToLanding && (
          <button
            onClick={onReturnToLanding}
            className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full border border-[#E5E0D8] bg-[#FAF9F5] hover:bg-[#2A2A2A] hover:text-[#F7F6F2] text-xs font-bold tracking-wider uppercase text-[#2A2A2A] transition-all cursor-pointer shadow-xs"
            title="返回 Landing 主页"
          >
            <span>←</span>
            <span>返回主页</span>
          </button>
        )}
      </div>

      {/* Navigation & Action Controls */}
      <div className="flex items-center space-x-4 sm:space-x-8">
        {/* Navigation links */}
        <nav className="hidden md:flex items-center space-x-6">
          <button
            onClick={() => setShowLegendModal(true)}
            className="text-xs sm:text-sm font-bold tracking-[0.15em] uppercase text-[#2A2A2A] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
          >
            Framework 说明
          </button>
        </nav>

        {/* Target Language Dropdown - Restricted strictly to Simplified and Traditional Chinese */}
        <div className="flex items-center space-x-2 bg-white/70 px-3.5 py-1.5 rounded-full border border-[#E5E0D8] text-xs sm:text-sm font-bold tracking-wider text-[#2A2A2A] shadow-xs">
          <Globe className="w-3.5 h-3.5 text-[#2A2A2A]" />
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="bg-transparent font-bold focus:outline-none cursor-pointer text-[#2A2A2A] text-xs sm:text-sm"
            title="选择翻译目标语言"
          >
            <option value="Chinese">简体中文</option>
            <option value="TraditionalChinese">繁體中文</option>
          </select>
        </div>

        {/* New Passage Button */}
        {hasResult ? (
          <button
            onClick={onResetToInput}
            className="px-5 py-2 border border-[#2A2A2A] rounded-full text-xs font-bold tracking-widest uppercase text-[#2A2A2A] hover:bg-[#2A2A2A] hover:text-[#F7F6F2] transition-all cursor-pointer"
          >
            New Passage
          </button>
        ) : (
          <button
            onClick={() => setShowLegendModal(false)}
            className="hidden"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* PIE Framework Explanation Modal */}
      {showLegendModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#FAF9F5] border border-[#E5E0D8] rounded-2xl max-w-lg w-full p-8 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
              <div className="flex items-center space-x-3">
                <div className="w-3.5 h-3.5 bg-[#2A2A2A] rounded-sm" />
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-[#2A2A2A]">
                  The PIE Academic Matrix
                </h3>
              </div>
              <button
                onClick={() => setShowLegendModal(false)}
                className="text-xs font-bold text-[#A8A29A] hover:text-[#2A2A2A] cursor-pointer"
              >
                ✕ 关闭
              </button>
            </div>

            <p className="text-sm text-[#554E45] mt-4 leading-relaxed font-sans">
              雅思学术类阅读（IELTS Academic Reading）文章遵循极严密的逻辑论证结构。<strong>PIE 框架</strong>将段落拆解为三个最核心的逻辑支柱：
            </p>

            <div className="space-y-3.5 mt-5">
              <div className="p-4 rounded-lg bg-rose-50/80 border-b-2 border-rose-300 border-x border-t border-rose-200">
                <div className="flex items-center space-x-2 font-bold text-rose-900 text-xs sm:text-sm tracking-wider uppercase">
                  <span className="w-5.5 h-5.5 rounded bg-rose-200 text-rose-950 flex items-center justify-center text-xs font-bold">P</span>
                  <span>Point (核心观点)</span>
                </div>
                <p className="text-xs sm:text-sm text-rose-800/90 mt-1 pl-7 font-sans leading-relaxed">
                  作者提出的中心论点、主题句或核心逻辑立论。
                </p>
              </div>

              <div className="p-4 rounded-lg bg-teal-50/80 border-b-2 border-teal-300 border-x border-t border-teal-200">
                <div className="flex items-center space-x-2 font-bold text-teal-900 text-xs sm:text-sm tracking-wider uppercase">
                  <span className="w-5.5 h-5.5 rounded bg-teal-200 text-teal-950 flex items-center justify-center text-xs font-bold">I</span>
                  <span>Illustration (阐述说明)</span>
                </div>
                <p className="text-xs sm:text-sm text-teal-800/90 mt-1 pl-7 font-sans leading-relaxed">
                  对核心观点进行展开的理论解释、概念机制或澄清说明。
                </p>
              </div>

              <div className="p-4 rounded-lg bg-amber-50/80 border-b-2 border-amber-300 border-x border-t border-amber-200">
                <div className="flex items-center space-x-2 font-bold text-amber-900 text-xs sm:text-sm tracking-wider uppercase">
                  <span className="w-5.5 h-5.5 rounded bg-amber-200 text-amber-950 flex items-center justify-center text-xs font-bold">E</span>
                  <span>Evidence (事实论据)</span>
                </div>
                <p className="text-xs sm:text-sm text-amber-800/90 mt-1 pl-7 font-sans leading-relaxed">
                  具体事实、历史年代、科学统计数据、研究实验或实地调查指标。
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E0D8] text-right">
              <button
                onClick={() => setShowLegendModal(false)}
                className="px-6 py-2 rounded-full bg-[#2A2A2A] text-[#F7F6F2] text-xs font-bold tracking-widest uppercase hover:bg-black transition-all cursor-pointer"
              >
                好的
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
