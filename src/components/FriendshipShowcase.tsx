import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { DAILY_STAGES, STUDY_STORIES } from '../data/friendshipData';
import { Language, StudyCategory } from '../types/workshop';
import { ResilientImage } from './ResilientImage';

interface FriendshipShowcaseProps {
  lang: Language;
}

const CATEGORY_TABS: { id: StudyCategory; label: { en: string; bn: string } }[] = [
  { id: 'all', label: { en: 'All Photos', bn: 'সব ছবি' } },
  { id: 'classroom', label: { en: 'Classroom Study', bn: 'শ্রেণিকক্ষ ও দলীয় পড়া' } },
  { id: 'coding', label: { en: 'Coding Lab', bn: 'কোডিং ল্যাব' } },
  { id: 'outdoor', label: { en: 'Outdoor & Library', bn: 'প্রকৃতি ও পাঠাগার' } },
];

export function FriendshipShowcase({ lang }: FriendshipShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<StudyCategory>('all');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    'coding-lab': true,
  });
  const [activeStageIdx, setActiveStageIdx] = useState<number>(2); // Start highlighting Class 8 Coding Workshop
  const [stageAnswers, setStageAnswers] = useState<Record<string, number>>({});

  const filteredStories =
    activeCategory === 'all'
      ? STUDY_STORIES
      : STUDY_STORIES.filter((s) => s.category === activeCategory);

  const toggleCardRoutine = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentStage = DAILY_STAGES[activeStageIdx];
  const selectedCheckOption = stageAnswers[currentStage.id];
  const hasAnsweredStage = typeof selectedCheckOption === 'number';
  const isStageAnswerCorrect = selectedCheckOption === currentStage.correctIndex;

  return (
    <div className="space-y-20">
      {/* Photo Gallery & How Friendship School Students Study */}
      <section id="campus" className="scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-700 mb-2">
              {lang === 'bn'
                ? '০১ · ক্যাম্পাস গ্যালারি ও পড়াশোনার পদ্ধতি'
                : '01 · Campus Gallery & Study Methods'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
              {lang === 'bn'
                ? 'ফ্রেন্ডশিপ স্কুলের ছবি ও শিক্ষার্থীরা কীভাবে পড়াশোনা করে'
                : 'Inside Friendship School: Photos & How Students Study'}
            </h2>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">
              {lang === 'bn'
                ? 'বাঁশ ও ইটের পরিবেশবান্ধব শ্রেণিকক্ষ, দলগত পাঠ, অষ্টম শ্রেণির কোডিং ল্যাব এবং প্রকৃতির মাঝে বিজ্ঞান চর্চার বাস্তব চিত্র।'
                : 'Explore how students learn across ventilated brick-and-bamboo classrooms, peer study circles, Class 8 coding labs, and sunlit libraries.'}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label={
              lang === 'bn' ? 'ক্যাম্পাস ছবির বিভাগ' : 'Filter study photos by category'
            }
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Photo Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredStories.map((story) => {
            const isExpanded = !!expandedCards[story.id];
            return (
              <article
                key={story.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <ResilientImage
                    src={story.imageSrc}
                    alt={story.imageAlt[lang]}
                    fallbackTitle={story.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-emerald-700 tabular-nums">
                      {story.indexLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{story.categoryLabel[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.scheduleWindow[lang]}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-slate-900 tracking-tight">
                    {story.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {story.summary[lang]}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => toggleCardRoutine(story.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 rounded"
                    >
                      <span>
                        {isExpanded
                          ? lang === 'bn'
                            ? 'শেখার ধাপ লুকান'
                            : 'Hide Study Steps'
                          : lang === 'bn'
                            ? 'শিক্ষার্থীরা কীভাবে পড়ে দেখুন'
                            : 'View How Students Study'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
                        {story.studySteps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="font-mono text-xs font-semibold text-emerald-700 mt-0.5 tabular-nums shrink-0">
                              0{idx + 1}.
                            </span>
                            <span className="leading-relaxed">{step[lang]}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive 2-Zone Daily Study Explorer */}
      <section id="study-methods" className="scroll-mt-24">
        <div className="pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-emerald-700 mb-2">
              {lang === 'bn'
                ? '০২ · দৈনিক পাঠচক্র ও ইন্টারঅ্যাকটিভ যাচাই'
                : '02 · Daily Study Rhythm Explorer'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
              {lang === 'bn'
                ? 'সকাল থেকে বিকাল: ফ্রেন্ডশিপ স্কুলের একটি শিক্ষা দিবস'
                : 'Morning to Afternoon: A Day of Learning'}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveStageIdx((prev) => Math.max(0, prev - 1))}
              disabled={activeStageIdx === 0}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'bn' ? 'আগের ধাপ' : 'Previous'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveStageIdx((prev) =>
                  Math.min(DAILY_STAGES.length - 1, prev + 1)
                )
              }
              disabled={activeStageIdx === DAILY_STAGES.length - 1}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'bn' ? 'পরের ধাপ' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStageIdx(0);
                setStageAnswers({});
              }}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              title={lang === 'bn' ? 'রিসেট করুন' : 'Reset'}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'bn' ? 'রিসেট' : 'Reset'}</span>
            </button>
          </div>
        </div>

        {/* Two-Zone Sandbox Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Zone: Stage Selector Timeline */}
          <div className="lg:col-span-5 space-y-3">
            {DAILY_STAGES.map((stage, index) => {
              const isSelected = index === activeStageIdx;
              const answeredCorrectly =
                stageAnswers[stage.id] === stage.correctIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageIdx(index)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                    isSelected
                      ? 'bg-white border-emerald-600 shadow-xs'
                      : 'bg-white/70 border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                      {stage.stepNumber} · {stage.time[lang]}
                    </span>
                    {answeredCorrectly && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'bn' ? 'সঠিক' : 'Checked'}</span>
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">
                    {stage.title[lang]}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {stage.subtitle[lang]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Zone: Active Stage Detail & Quick Interactive Comprehension Check */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                {lang === 'bn' ? 'ধাপ' : 'Stage'} {currentStage.stepNumber} / 0
                {DAILY_STAGES.length} · {currentStage.time[lang]}
              </span>
              <span className="text-xs text-slate-500">
                {lang === 'bn' ? 'ইন্টারঅ্যাকটিভ অনুশীলন' : 'Interactive Concept Check'}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-slate-900 tracking-tight">
              {currentStage.title[lang]}
            </h3>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              {currentStage.methodDetail[lang]}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {lang === 'bn' ? 'শিক্ষার্থীর ভূমিকা' : 'Student Role'}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900 leading-relaxed">
                  {currentStage.studentRole[lang]}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {lang === 'bn' ? 'মূল পাঠাভ্যাস' : 'Core Study Habit'}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900 leading-relaxed">
                  {currentStage.keyHabit[lang]}
                </p>
              </div>
            </div>

            {/* Interactive Quick Check */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-sm font-semibold text-slate-900">
                {currentStage.quickCheckQuestion[lang]}
              </p>
              <div className="mt-3 space-y-2.5">
                {currentStage.quickCheckOptions.map((option, optIdx) => {
                  const isPicked = selectedCheckOption === optIdx;
                  const isRight = optIdx === currentStage.correctIndex;
                  let btnStyle =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                  if (hasAnsweredStage) {
                    if (isRight) {
                      btnStyle =
                        'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium';
                    } else if (isPicked) {
                      btnStyle = 'bg-red-50 border-red-400 text-red-900';
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        setStageAnswers((prev) => ({
                          ...prev,
                          [currentStage.id]: optIdx,
                        }))
                      }
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-emerald-600 ${btnStyle}`}
                    >
                      <span>{option[lang]}</span>
                      {hasAnsweredStage && isRight && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>{lang === 'bn' ? 'সঠিক উত্তর' : 'Correct'}</span>
                        </span>
                      )}
                      {hasAnsweredStage && isPicked && !isRight && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>{lang === 'bn' ? 'পুনরায় দেখুন' : 'Try Again'}</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredStage && (
                <p
                  className={`mt-3 text-xs font-medium flex items-center gap-1.5 ${
                    isStageAnswerCorrect ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {isStageAnswerCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'bn'
                          ? 'দারুণ! এটিই ফ্রেন্ডশিপ স্কুলের এই ধাপের মূল শেখার পদ্ধতি।'
                          : 'Great! You identified the core learning habit for this stage.'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'bn'
                          ? 'সবুজ চিহ্নিত উত্তরটি দেখুন—দলীয় অংশগ্রহণ ও সক্রিয় চর্চাই আমাদের মূল শক্তি।'
                          : 'Review the highlighted correct option above—active participation drives each stage.'}
                      </span>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
