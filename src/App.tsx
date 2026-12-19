import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Code2, Languages } from 'lucide-react';
import {
  DEFAULT_SURVEY_BN,
  DEFAULT_SURVEY_EN,
  HERO_CAMPUS_IMAGE,
  INITIAL_RESPONSES,
} from './data/friendshipData';
import { FriendshipShowcase } from './components/FriendshipShowcase';
import { ResilientImage } from './components/ResilientImage';
import { StudioTab, WorkshopStudio } from './components/WorkshopStudio';
import { Language, SurveyConfig, SurveyResponse } from './types/workshop';

const STORAGE_SURVEY_KEY = 'friendship_studio_survey_v1';
const STORAGE_RESPONSES_KEY = 'friendship_studio_responses_v1';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [studioTab, setStudioTab] = useState<StudioTab>('results');

  const [survey, setSurvey] = useState<SurveyConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SURVEY_KEY);
      if (saved) return JSON.parse(saved) as SurveyConfig;
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SURVEY_BN;
  });

  const [responses, setResponses] = useState<SurveyResponse[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RESPONSES_KEY);
      if (saved) return JSON.parse(saved) as SurveyResponse[];
    } catch {
      // ignore storage errors
    }
    return INITIAL_RESPONSES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SURVEY_KEY, JSON.stringify(survey));
    } catch {
      // ignore storage errors
    }
  }, [survey]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RESPONSES_KEY, JSON.stringify(responses));
    } catch {
      // ignore storage errors
    }
  }, [responses]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Keep default survey text synchronized when switching language if user hasn't customized ID
  const handleSwitchLanguage = (nextLang: Language) => {
    setLang(nextLang);
    if (
      survey.title === DEFAULT_SURVEY_EN.title ||
      survey.title === DEFAULT_SURVEY_BN.title
    ) {
      setSurvey(nextLang === 'bn' ? DEFAULT_SURVEY_BN : DEFAULT_SURVEY_EN);
    }
  };

  const scrollToStudioTab = (tab: StudioTab) => {
    setStudioTab(tab);
    const el = document.getElementById('workshop-studio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 rounded"
          >
            Friendship School Studio
          </a>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="Primary navigation"
          >
            <a
              href="#campus"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'bn' ? 'ক্যাম্পাস ছবি' : 'Campus'}
            </a>
            <a
              href="#study-methods"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'bn' ? 'পড়াশোনার পদ্ধতি' : 'How We Study'}
            </a>
            <button
              type="button"
              onClick={() => scrollToStudioTab('builder')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'bn' ? 'সার্ভে বিল্ডার' : 'Survey Builder'}
            </button>
            <button
              type="button"
              onClick={() => scrollToStudioTab('results')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'bn' ? 'লাইভ ফলাফল' : 'Live Results'}
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToStudioTab('take')}
              className="px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              {lang === 'bn' ? 'সার্ভে দিন' : 'Take Survey'}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-20">
        {/* Hero Section: Balanced 2-Column Split + Full-Width 4-Column Metric Strip */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                {/* Language Switcher Toolbar (below header, inside Hero) */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <p className="text-xs font-medium text-slate-500">
                    {lang === 'bn'
                      ? 'অষ্টম শ্রেণির কোডিং প্রজেক্ট · সামিহা জান্নাতুল আক্তার'
                      : 'Class 8 Coding Project · Samiha Jannatul Akter'}
                  </p>

                  <div
                    className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
                    role="group"
                    aria-label="Language switcher"
                  >
                    <Languages
                      className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-0.5"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => handleSwitchLanguage('bn')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        lang === 'bn'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      বাংলা
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSwitchLanguage('en')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        lang === 'en'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      English
                    </button>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.15] text-balance">
                  {lang === 'bn'
                    ? 'ফ্রেন্ডশিপ স্কুল: একসাথে শেখা ও কোডিংয়ের নতুন দিগন্ত'
                    : 'Friendship School: Collaborative Learning & Student Coding'}
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {lang === 'bn'
                    ? 'আমি সামিহা জান্নাতুল আক্তার, অষ্টম শ্রেণির একজন শিক্ষার্থী এবং কোডিং নিয়ে কাজ করি। এই প্রজেক্টে ফ্রেন্ডশিপ স্কুলের পরিবেশবান্ধব ক্যাম্পাস, শিক্ষার্থীদের আনন্দময় পড়াশোনার ধরন এবং ওয়ার্কশপ ফিডব্যাক কুইজের লাইভ বিশ্লেষণ তুলে ধরা হয়েছে।'
                    : 'Created by Samiha Jannatul Akter, a Class 8 student working in coding. Explore Friendship School’s eco-friendly campus photography, how students study together, and an interactive post-session workshop feedback & quiz studio.'}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToStudioTab('take')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {lang === 'bn'
                      ? 'ওয়ার্কশপ কুইজ শুরু করুন'
                      : 'Start Workshop Quiz'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#campus"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {lang === 'bn'
                      ? 'স্কুলের ছবি ও পড়াশোনা দেখুন'
                      : 'Explore School Photos'}
                  </span>
                </a>
              </div>
            </div>

            {/* Right Hero Media Column (stretched to match copy height) */}
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-200 min-h-[280px] sm:min-h-[340px]">
              <ResilientImage
                src={HERO_CAMPUS_IMAGE}
                alt={
                  lang === 'bn'
                    ? 'নদীর তীরে সবুজ গাছপালা ও বাঁশ-ইটের পরিবেশবান্ধব ফ্রেন্ডশিপ স্কুল ক্যাম্পাস'
                    : 'Friendship School eco-friendly brick and bamboo campus surrounded by trees and river in Bangladesh'
                }
                fallbackTitle="Friendship School Campus"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                <p className="text-xs font-medium text-emerald-200">
                  {lang === 'bn'
                    ? 'ফ্রেন্ডশিপ স্কুল ক্যাম্পাস · পরিবেশবান্ধব স্থাপত্য'
                    : 'Friendship School Campus · Sustainable Riverine Architecture'}
                </p>
                <p className="mt-1 text-sm text-white/95">
                  {lang === 'bn'
                    ? 'প্রাকৃতিক আলো-বাতাসের শ্রেণিকক্ষ, সবুজ বাগান ও দলগত শিক্ষার প্রাণবন্ত পরিবেশ।'
                    : 'Naturally ventilated brick-and-bamboo classrooms designed for joyful, resilient community learning.'}
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Summary Strip below Hero Split */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="p-5">
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>{lang === 'bn' ? 'প্রজেক্ট নির্মাতা' : 'Project Creator'}</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {lang === 'bn'
                  ? 'সামিহা জান্নাতুল আক্তার'
                  : 'Samiha Jannatul Akter'}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn' ? 'অষ্টম শ্রেণি · কোডিং' : 'Class 8 · Coding'}
              </p>
            </div>

            <div className="p-5">
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>{lang === 'bn' ? 'শেখার মূল ধরন' : 'Study Focus'}</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {lang === 'bn'
                  ? 'দলগত পাঠ ও ডিজিটাল ল্যাব'
                  : 'Peer Study & Coding Lab'}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn' ? '৪টি মূল শিক্ষণ ধাপ' : '4 Core Learning Stages'}
              </p>
            </div>

            <div className="p-5">
              <p className="text-xs text-slate-500">
                {lang === 'bn' ? 'ওয়ার্কশপ প্রশ্ন সংখ্যা' : 'Survey Questions'}
              </p>
              <p className="mt-1 text-xl font-semibold font-mono text-slate-900 tabular-nums">
                {survey.questions.length}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn'
                  ? 'মতামত ও কুইজ সমন্বিত'
                  : 'Feedback & Graded Quiz'}
              </p>
            </div>

            <div className="p-5">
              <p className="text-xs text-slate-500">
                {lang === 'bn' ? 'সংগৃহীত লাইভ উত্তর' : 'Live Responses'}
              </p>
              <p className="mt-1 text-xl font-semibold font-mono text-emerald-700 tabular-nums">
                {responses.length}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn'
                  ? 'তাৎক্ষণিক গ্রাফে প্রদর্শিত'
                  : 'Updated in Real Time'}
              </p>
            </div>
          </div>
        </section>

        {/* Friendship School Photo Showcase & Interactive Daily Study Rhythm */}
        <FriendshipShowcase lang={lang} />

        {/* Workshop Feedback & Quiz Builder + Live Visual Breakdown */}
        <WorkshopStudio
          lang={lang}
          activeTab={studioTab}
          onTabChange={setStudioTab}
          survey={survey}
          onUpdateSurvey={setSurvey}
          responses={responses}
          onAddResponse={(newResp) =>
            setResponses((prev) => [newResp, ...prev])
          }
          onResetResponses={() => setResponses(INITIAL_RESPONSES)}
          onResetSurveyTemplate={() =>
            setSurvey(lang === 'bn' ? DEFAULT_SURVEY_BN : DEFAULT_SURVEY_EN)
          }
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-20 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            {lang === 'bn'
              ? 'ফ্রেন্ডশিপ স্কুল প্রজেক্ট ও ওয়ার্কশপ সার্ভে স্টুডিও · নির্মাণে: সামিহা জান্নাতুল আক্তার (অষ্টম শ্রেণি)'
              : 'Friendship School Showcase & Workshop Quiz Studio · Created by Samiha Jannatul Akter (Class 8)'}
          </p>
          <div className="flex items-center gap-6">
            <a href="#campus" className="hover:text-slate-900 transition-colors">
              {lang === 'bn' ? 'ছবির গ্যালারি' : 'Campus Gallery'}
            </a>
            <a href="#study-methods" className="hover:text-slate-900 transition-colors">
              {lang === 'bn' ? 'পড়াশোনার ধরন' : 'Study Rhythm'}
            </a>
            <button
              type="button"
              onClick={() => scrollToStudioTab('builder')}
              className="hover:text-slate-900 transition-colors"
            >
              {lang === 'bn' ? 'সার্ভে বিল্ডার' : 'Survey Builder'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
