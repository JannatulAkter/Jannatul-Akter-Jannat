import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FilePlus2,
  PencilLine,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  Language,
  QuestionType,
  RespondentRole,
  SurveyConfig,
  SurveyQuestion,
  SurveyResponse,
} from '../types/workshop';
import { ConfirmModal } from './ConfirmModal';

export type StudioTab = 'builder' | 'take' | 'results';

interface WorkshopStudioProps {
  lang: Language;
  activeTab: StudioTab;
  onTabChange: (tab: StudioTab) => void;
  survey: SurveyConfig;
  onUpdateSurvey: (next: SurveyConfig) => void;
  responses: SurveyResponse[];
  onAddResponse: (response: SurveyResponse) => void;
  onResetResponses: () => void;
  onResetSurveyTemplate: () => void;
}

const ROLES: RespondentRole[] = [
  'Class 8 Student',
  'Student',
  'Teacher',
  'Workshop Guest',
];

export function WorkshopStudio({
  lang,
  activeTab,
  onTabChange,
  survey,
  onUpdateSurvey,
  responses,
  onAddResponse,
  onResetResponses,
  onResetSurveyTemplate,
}: WorkshopStudioProps) {
  // Builder confirmation state
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    action: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: '',
    action: () => {},
  });

  // Survey Taker state
  const [respondentName, setRespondentName] = useState('');
  const [respondentRole, setRespondentRole] =
    useState<RespondentRole>('Class 8 Student');
  const [draftAnswers, setDraftAnswers] = useState<
    Record<string, string | number>
  >({});
  const [formError, setFormError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<SurveyResponse | null>(
    null
  );

  // Results filter state
  const [roleFilter, setRoleFilter] = useState<'all' | RespondentRole>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered responses for analytics
  const filteredResponses = useMemo(() => {
    return responses.filter((resp) => {
      if (roleFilter !== 'all' && resp.role !== roleFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const nameMatch = resp.respondentName.toLowerCase().includes(q);
        const roleMatch = resp.role.toLowerCase().includes(q);
        const answerMatch = Object.values(resp.answers).some((val) =>
          String(val).toLowerCase().includes(q)
        );
        return nameMatch || roleMatch || answerMatch;
      }
      return true;
    });
  }, [responses, roleFilter, searchQuery]);

  // Summary metrics across filtered responses
  const analyticsSummary = useMemo(() => {
    const total = filteredResponses.length;
    const ratingQuestions = survey.questions.filter((q) => q.type === 'rating');
    let ratingSum = 0;
    let ratingCount = 0;
    ratingQuestions.forEach((q) => {
      filteredResponses.forEach((r) => {
        const val = r.answers[q.id];
        if (typeof val === 'number' && val >= 1 && val <= 5) {
          ratingSum += val;
          ratingCount += 1;
        }
      });
    });
    const avgRating = ratingCount > 0 ? ratingSum / ratingCount : 0;

    const quizQuestions = survey.questions.filter(
      (q) => q.type === 'quiz' && typeof q.correctOptionIndex === 'number'
    );
    let quizCorrect = 0;
    let quizTotal = 0;
    quizQuestions.forEach((q) => {
      filteredResponses.forEach((r) => {
        const val = r.answers[q.id];
        if (typeof val === 'number') {
          quizTotal += 1;
          if (val === q.correctOptionIndex) quizCorrect += 1;
        }
      });
    });
    const quizAccuracy =
      quizTotal > 0 ? Math.round((quizCorrect / quizTotal) * 100) : 0;

    const class8Count = filteredResponses.filter(
      (r) => r.role === 'Class 8 Student'
    ).length;

    return {
      total,
      avgRating,
      ratingCount,
      quizAccuracy,
      quizQuestionsCount: quizQuestions.length,
      class8Count,
    };
  }, [filteredResponses, survey.questions]);

  // Builder handlers
  const updateQuestion = (
    qId: string,
    updater: (q: SurveyQuestion) => SurveyQuestion
  ) => {
    onUpdateSurvey({
      ...survey,
      questions: survey.questions.map((q) => (q.id === qId ? updater(q) : q)),
    });
  };

  const addQuestion = (type: QuestionType) => {
    const newId = `q-${Date.now()}`;
    const defaults: Record<QuestionType, SurveyQuestion> = {
      multiple_choice: {
        id: newId,
        type: 'multiple_choice',
        prompt:
          lang === 'bn'
            ? 'নতুন বহুনির্বাচনী প্রশ্ন লিখুন'
            : 'New workshop feedback question',
        required: true,
        options:
          lang === 'bn'
            ? ['বিকল্প ১', 'বিকল্প ২', 'বিকল্প ৩']
            : ['Option A', 'Option B', 'Option C'],
      },
      quiz: {
        id: newId,
        type: 'quiz',
        prompt:
          lang === 'bn'
            ? 'কুইজ: সঠিক উত্তরটি নির্বাচন করুন'
            : 'Quiz: Check your understanding from today’s session',
        required: true,
        options:
          lang === 'bn'
            ? ['সঠিক উত্তর', 'ভুল বিকল্প ১', 'ভুল বিকল্প ২']
            : ['Correct concept', 'Distractor option A', 'Distractor option B'],
        correctOptionIndex: 0,
      },
      rating: {
        id: newId,
        type: 'rating',
        prompt:
          lang === 'bn'
            ? 'এই অংশটি তোমার কাছে কেমন লেগেছে? (১–৫)'
            : 'How helpful was this part of the workshop? (1–5)',
        required: true,
      },
      short_text: {
        id: newId,
        type: 'short_text',
        prompt:
          lang === 'bn'
            ? 'তোমার সংক্ষিপ্ত মতামত লিখো'
            : 'Share a brief reflection or takeaway',
        required: false,
      },
    };
    onUpdateSurvey({
      ...survey,
      questions: [...survey.questions, defaults[type]],
    });
  };

  const moveQuestion = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= survey.questions.length) return;
    const copy = [...survey.questions];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    onUpdateSurvey({ ...survey, questions: copy });
  };

  const requestDeleteQuestion = (q: SurveyQuestion) => {
    setConfirmState({
      isOpen: true,
      title: lang === 'bn' ? 'প্রশ্ন মুছে ফেলবেন?' : 'Delete Question?',
      message:
        lang === 'bn'
          ? `"${q.prompt}" প্রশ্নটি সার্ভে থেকে স্থায়ীভাবে মুছে ফেলা হবে।`
          : `Remove "${q.prompt}" from this workshop survey?`,
      confirmLabel: lang === 'bn' ? 'মুছে ফেলুন' : 'Delete Question',
      action: () => {
        onUpdateSurvey({
          ...survey,
          questions: survey.questions.filter((item) => item.id !== q.id),
        });
        setConfirmState((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  // Export Survey Schema JSON
  const handleExportSurveyJson = () => {
    const blob = new Blob([JSON.stringify(survey, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${survey.id || 'workshop-survey'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Export Responses CSV
  const handleExportCsv = () => {
    const headers = [
      'Respondent',
      'Role',
      'Submitted At',
      ...survey.questions.map((q) => q.prompt.replace(/"/g, '""')),
    ];
    const rows = filteredResponses.map((r) => {
      const cells = [
        r.respondentName,
        r.role,
        r.submittedAt,
        ...survey.questions.map((q) => {
          const raw = r.answers[q.id];
          if (raw === undefined || raw === '') return '';
          if (
            (q.type === 'multiple_choice' || q.type === 'quiz') &&
            typeof raw === 'number' &&
            q.options?.[raw]
          ) {
            return q.options[raw];
          }
          return String(raw);
        }),
      ];
      return cells.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',');
    });
    const csvContent = [
      headers.map((h) => `"${h}"`).join(','),
      ...rows,
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${survey.id || 'workshop'}-responses.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Submit Survey Taker
  const handleSubmitSurvey = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    for (const q of survey.questions) {
      if (q.required) {
        const val = draftAnswers[q.id];
        if (val === undefined || val === '') {
          setFormError(
            lang === 'bn'
              ? `অনুগ্রহ করে আবশ্যিক প্রশ্নটির উত্তর দিন: "${q.prompt}"`
              : `Please answer the required question: "${q.prompt}"`
          );
          return;
        }
      }
    }

    const newResponse: SurveyResponse = {
      id: `resp-${Date.now()}`,
      respondentName:
        respondentName.trim() ||
        (lang === 'bn' ? 'অনামা শিক্ষার্থী' : 'Anonymous Participant'),
      role: respondentRole,
      submittedAt: new Date().toISOString(),
      answers: { ...draftAnswers },
    };

    onAddResponse(newResponse);
    setLastSubmitted(newResponse);
    setDraftAnswers({});
    setRespondentName('');
  };

  // Helper to calculate a respondent's quiz score
  const getQuizScore = (resp: SurveyResponse) => {
    const quizQs = survey.questions.filter(
      (q) => q.type === 'quiz' && typeof q.correctOptionIndex === 'number'
    );
    if (quizQs.length === 0) return null;
    let correct = 0;
    quizQs.forEach((q) => {
      if (resp.answers[q.id] === q.correctOptionIndex) correct += 1;
    });
    return { correct, total: quizQs.length };
  };

  return (
    <section id="workshop-studio" className="scroll-mt-24 pt-4">
      {/* Studio Header & 3-Tab Switcher */}
      <div className="pb-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-700 mb-2">
            {lang === 'bn'
              ? '০৩ · ওয়ার্কশপ ফিডব্যাক ও কুইজ স্টুডিও'
              : '03 · Workshop Feedback & Quiz Studio'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
            {lang === 'bn'
              ? 'পোস্ট-সেশন সার্ভে তৈরি করুন এবং লাইভ ফলাফল দেখুন'
              : 'Build Post-Session Surveys & View Live Response Breakdowns'}
          </h2>
          <p className="mt-2 text-base text-slate-600 leading-relaxed">
            {lang === 'bn'
              ? 'ফ্রেন্ডশিপ স্কুল ওয়ার্কশপের জন্য নিজস্ব কুইজ ও ফিডব্যাক প্রশ্ন তৈরি করুন, অংশগ্রহণকারীদের উত্তর সংগ্রহ করুন এবং তাৎক্ষণিক চার্টে ফলাফল বিশ্লেষণ করুন।'
              : 'Design custom workshop feedback questions and graded quiz checks, collect live participant responses, and inspect visual breakdowns in real time.'}
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start lg:self-auto"
          role="tablist"
          aria-label={lang === 'bn' ? 'স্টুডিও ট্যাব' : 'Workshop studio tabs'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'builder'}
            onClick={() => onTabChange('builder')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 ${
              activeTab === 'builder'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'bn' ? 'সার্ভে বিল্ডার' : 'Survey Builder'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'take'}
            onClick={() => {
              setLastSubmitted(null);
              onTabChange('take');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 ${
              activeTab === 'take'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lang === 'bn' ? 'সার্ভে দিন' : 'Take Survey'}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'results'}
            onClick={() => onTabChange('results')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 ${
              activeTab === 'results'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">
              {lang === 'bn'
                ? `লাইভ ফলাফল (${responses.length})`
                : `Live Results (${responses.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: SURVEY & QUIZ BUILDER */}
      {activeTab === 'builder' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Settings & Actions Column */}
          <div className="lg:col-span-4 space-y-6 bg-white border border-slate-200 rounded-xl p-6">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {lang === 'bn' ? 'সেশনের তথ্য' : 'Workshop Session Details'}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {lang === 'bn'
                  ? 'সার্ভের শিরোনাম ও পরিচালকের নাম সম্পাদনা করুন।'
                  : 'Customize the survey header shown to workshop attendees.'}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="survey-title-input"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {lang === 'bn' ? 'সার্ভে শিরোনাম' : 'Survey Title'}
                </label>
                <input
                  id="survey-title-input"
                  type="text"
                  value={survey.title}
                  onChange={(e) =>
                    onUpdateSurvey({ ...survey, title: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="survey-desc-input"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {lang === 'bn' ? 'বিবরণ' : 'Description'}
                </label>
                <textarea
                  id="survey-desc-input"
                  rows={3}
                  value={survey.description}
                  onChange={(e) =>
                    onUpdateSurvey({ ...survey, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <div>
                  <label
                    htmlFor="survey-host-input"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {lang === 'bn' ? 'পরিচালক / নির্মাতা' : 'Workshop Host'}
                  </label>
                  <input
                    id="survey-host-input"
                    type="text"
                    value={survey.hostName}
                    onChange={(e) =>
                      onUpdateSurvey({ ...survey, hostName: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="survey-date-input"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {lang === 'bn' ? 'তারিখ / সেশন' : 'Session Date'}
                  </label>
                  <input
                    id="survey-date-input"
                    type="text"
                    value={survey.sessionDate}
                    onChange={(e) =>
                      onUpdateSurvey({ ...survey, sessionDate: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setLastSubmitted(null);
                  onTabChange('take');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'bn'
                    ? 'লাইভ সার্ভে চালু করুন'
                    : 'Open Live Survey Runner'}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleExportSurveyJson}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'JSON ডাউনলোড' : 'Export JSON'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setConfirmState({
                      isOpen: true,
                      title:
                        lang === 'bn'
                          ? 'মূল টেমপ্লেটে ফিরে যাবেন?'
                          : 'Reset Survey Template?',
                      message:
                        lang === 'bn'
                          ? 'আপনার করা প্রশ্ন পরিবর্তনগুলো মুছে গিয়ে ফ্রেন্ডশিপ স্কুলের মূল টেমপ্লেট লোড হবে।'
                          : 'Restore the default Friendship School workshop survey and quiz questions?',
                      confirmLabel: lang === 'bn' ? 'রিসেট করুন' : 'Reset Template',
                      action: () => {
                        onResetSurveyTemplate();
                        setConfirmState((prev) => ({ ...prev, isOpen: false }));
                      },
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'রিসেট টেমপ্লেট' : 'Reset Default'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Question Editor List */}
          <div className="lg:col-span-8 space-y-5">
            {survey.questions.map((q, qIndex) => (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                      Q{String(qIndex + 1).padStart(2, '0')}
                    </span>
                    <select
                      aria-label={
                        lang === 'bn' ? 'প্রশ্নের ধরন' : 'Question type'
                      }
                      value={q.type}
                      onChange={(e) => {
                        const nextType = e.target.value as QuestionType;
                        updateQuestion(q.id, (curr) => ({
                          ...curr,
                          type: nextType,
                          options:
                            nextType === 'multiple_choice' || nextType === 'quiz'
                              ? curr.options && curr.options.length >= 2
                                ? curr.options
                                : ['Option 1', 'Option 2']
                              : undefined,
                          correctOptionIndex:
                            nextType === 'quiz'
                              ? curr.correctOptionIndex ?? 0
                              : undefined,
                        }));
                      }}
                      className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:border-emerald-600 focus:outline-none"
                    >
                      <option value="multiple_choice">
                        {lang === 'bn' ? 'বহুনির্বাচনী (মতামত)' : 'Multiple Choice'}
                      </option>
                      <option value="quiz">
                        {lang === 'bn' ? 'কুইজ (সঠিক উত্তরসহ)' : 'Quiz (Graded)'}
                      </option>
                      <option value="rating">
                        {lang === 'bn' ? '১–৫ রেটিং স্কেল' : '1–5 Rating Scale'}
                      </option>
                      <option value="short_text">
                        {lang === 'bn' ? 'সংক্ষিপ্ত মতামত' : 'Short Feedback'}
                      </option>
                    </select>

                    <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={q.required}
                        onChange={(e) =>
                          updateQuestion(q.id, (curr) => ({
                            ...curr,
                            required: e.target.checked,
                          }))
                        }
                        className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                      />
                      <span>{lang === 'bn' ? 'আবশ্যিক' : 'Required'}</span>
                    </label>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveQuestion(qIndex, -1)}
                      disabled={qIndex === 0}
                      className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg disabled:opacity-30 transition-colors"
                      aria-label={lang === 'bn' ? 'উপরে নিন' : 'Move up'}
                    >
                      <ArrowUp className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveQuestion(qIndex, 1)}
                      disabled={qIndex === survey.questions.length - 1}
                      className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg disabled:opacity-30 transition-colors"
                      aria-label={lang === 'bn' ? 'নিচে নিন' : 'Move down'}
                    >
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => requestDeleteQuestion(q)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      aria-label={lang === 'bn' ? 'প্রশ্ন মুছুন' : 'Delete question'}
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <input
                    type="text"
                    value={q.prompt}
                    onChange={(e) =>
                      updateQuestion(q.id, (curr) => ({
                        ...curr,
                        prompt: e.target.value,
                      }))
                    }
                    placeholder={
                      lang === 'bn'
                        ? 'প্রশ্ন লিখুন...'
                        : 'Enter question prompt...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                {(q.type === 'multiple_choice' || q.type === 'quiz') && (
                  <div className="mt-4 space-y-2.5">
                    {q.type === 'quiz' && (
                      <p className="text-xs text-emerald-700 font-medium">
                        {lang === 'bn'
                          ? 'কুইজের সঠিক উত্তরটি বাম পাশের রেডিও বাটনে চিহ্নিত করুন:'
                          : 'Select the correct answer key for auto-grading:'}
                      </p>
                    )}

                    {(q.options || []).map((opt, optIdx) => (
                      <div key={optIdx} className="flex items-center gap-2.5">
                        {q.type === 'quiz' ? (
                          <input
                            type="radio"
                            name={`correct-${q.id}`}
                            checked={q.correctOptionIndex === optIdx}
                            onChange={() =>
                              updateQuestion(q.id, (curr) => ({
                                ...curr,
                                correctOptionIndex: optIdx,
                              }))
                            }
                            aria-label={`Mark option ${optIdx + 1} as correct`}
                            className="h-4 w-4 text-emerald-700 border-slate-300 focus:ring-emerald-600 shrink-0"
                          />
                        ) : (
                          <span className="font-mono text-xs text-slate-400 w-4 text-center shrink-0 tabular-nums">
                            {optIdx + 1}
                          </span>
                        )}

                        <input
                          type="text"
                          value={opt}
                          onChange={(e) =>
                            updateQuestion(q.id, (curr) => {
                              const nextOpts = [...(curr.options || [])];
                              nextOpts[optIdx] = e.target.value;
                              return { ...curr, options: nextOpts };
                            })
                          }
                          className="flex-1 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-800 focus:border-emerald-600 focus:outline-none"
                        />

                        {(q.options?.length || 0) > 2 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateQuestion(q.id, (curr) => {
                                const nextOpts = (curr.options || []).filter(
                                  (_, i) => i !== optIdx
                                );
                                let nextCorrect = curr.correctOptionIndex;
                                if (typeof nextCorrect === 'number') {
                                  if (nextCorrect === optIdx) nextCorrect = 0;
                                  else if (nextCorrect > optIdx)
                                    nextCorrect -= 1;
                                }
                                return {
                                  ...curr,
                                  options: nextOpts,
                                  correctOptionIndex: nextCorrect,
                                };
                              })
                            }
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition-colors"
                            aria-label={
                              lang === 'bn' ? 'বিকল্প বাদ দিন' : 'Remove option'
                            }
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        updateQuestion(q.id, (curr) => ({
                          ...curr,
                          options: [
                            ...(curr.options || []),
                            lang === 'bn'
                              ? `বিকল্প ${(curr.options?.length || 0) + 1}`
                              : `Option ${(curr.options?.length || 0) + 1}`,
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-800 pt-1"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'bn' ? 'নতুন বিকল্প যোগ করুন' : 'Add Option'}</span>
                    </button>
                  </div>
                )}

                {q.type === 'rating' && (
                  <p className="mt-3 text-xs text-slate-500">
                    {lang === 'bn'
                      ? 'উত্তরদাতারা ১ থেকে ৫ তারকা রেটিং দিতে পারবেন।'
                      : 'Participants will rate from 1 to 5 stars.'}
                  </p>
                )}

                {q.type === 'short_text' && (
                  <p className="mt-3 text-xs text-slate-500">
                    {lang === 'bn'
                      ? 'উত্তরদাতারা নিজের ভাষায় সংক্ষিপ্ত মতামত লিখতে পারবেন।'
                      : 'Participants can write open-ended workshop feedback.'}
                  </p>
                )}
              </div>
            ))}

            {/* Add Question Toolbar */}
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-600 mb-3 flex items-center gap-1.5">
                <FilePlus2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>
                  {lang === 'bn'
                    ? 'সার্ভেতে নতুন প্রশ্ন যোগ করুন'
                    : 'Add New Question to Post-Session Survey'}
                </span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => addQuestion('multiple_choice')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:border-emerald-600 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'বহুনির্বাচনী' : 'Multiple Choice'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => addQuestion('quiz')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:border-emerald-600 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'কুইজ প্রশ্ন' : 'Graded Quiz'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => addQuestion('rating')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:border-emerald-600 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>{lang === 'bn' ? '১–৫ রেটিং' : '1–5 Rating'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => addQuestion('short_text')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:border-emerald-600 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'সংক্ষিপ্ত মতামত' : 'Short Feedback'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TAKE POST-SESSION SURVEY */}
      {activeTab === 'take' && (
        <div className="mt-8 max-w-3xl mx-auto">
          {lastSubmitted ? (
            <div className="bg-white border border-emerald-200 rounded-xl p-8">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {lang === 'bn'
                      ? 'ধন্যবাদ! আপনার মতামত ও কুইজের উত্তর সংরক্ষিত হয়েছে'
                      : 'Thank you! Your workshop response is now live'}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {lang === 'bn'
                      ? `${lastSubmitted.respondentName} (${lastSubmitted.role}) হিসেবে আপনার উত্তর লাইভ চার্টে যুক্ত হয়েছে।`
                      : `Submitted by ${lastSubmitted.respondentName} (${lastSubmitted.role}). The live visual breakdown has updated immediately.`}
                  </p>
                </div>
              </div>

              {/* Quiz Score Breakdown for Respondent */}
              {(() => {
                const score = getQuizScore(lastSubmitted);
                if (!score) return null;
                return (
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <p className="text-sm font-semibold text-slate-900 tabular-nums">
                      {lang === 'bn'
                        ? `আপনার কুইজ স্কোর: ${score.correct} / ${score.total} সঠিক`
                        : `Your Quiz Score: ${score.correct} / ${score.total} Correct`}
                    </p>
                    <div className="mt-4 space-y-3">
                      {survey.questions
                        .filter((q) => q.type === 'quiz')
                        .map((q) => {
                          const picked = lastSubmitted.answers[q.id];
                          const isCorrect = picked === q.correctOptionIndex;
                          return (
                            <div
                              key={q.id}
                              className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                            >
                              <p className="font-medium text-slate-900">
                                {q.prompt}
                              </p>
                              <div className="mt-2 flex items-center gap-2 text-xs font-medium">
                                {isCorrect ? (
                                  <span className="inline-flex items-center gap-1 text-emerald-700">
                                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                    <span>
                                      {lang === 'bn' ? 'সঠিক উত্তর:' : 'Correct:'}{' '}
                                      {typeof picked === 'number' &&
                                        q.options?.[picked]}
                                    </span>
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-red-700">
                                    <XCircle className="w-4 h-4" aria-hidden="true" />
                                    <span>
                                      {lang === 'bn' ? 'সঠিক উত্তর ছিল:' : 'Correct answer:'}{' '}
                                      {typeof q.correctOptionIndex === 'number' &&
                                        q.options?.[q.correctOptionIndex]}
                                    </span>
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                );
              })()}

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onTabChange('results')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <BarChart3 className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'bn'
                      ? 'লাইভ ফলাফল দেখুন'
                      : 'View Live Visual Breakdown'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setLastSubmitted(null)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  {lang === 'bn'
                    ? 'আরেকটি উত্তর জমা দিন'
                    : 'Submit Another Response'}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmitSurvey}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
            >
              <div className="pb-6 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{survey.hostName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{survey.sessionDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {survey.questions.length}{' '}
                    {lang === 'bn' ? 'টি প্রশ্ন' : 'Questions'}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-semibold text-slate-900">
                  {survey.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {survey.description}
                </p>
              </div>

              {/* Participant Name & Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-slate-100">
                <div>
                  <label
                    htmlFor="respondent-name"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {lang === 'bn' ? 'আপনার নাম' : 'Your Name'}
                  </label>
                  <input
                    id="respondent-name"
                    type="text"
                    value={respondentName}
                    onChange={(e) => setRespondentName(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'যেমন: সামিহা জান্নাতুল আক্তার'
                        : 'e.g. Samiha Jannatul Akter'
                    }
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="respondent-role"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {lang === 'bn' ? 'পরিচয় / শ্রেণি' : 'Role / Class'}
                  </label>
                  <select
                    id="respondent-role"
                    value={respondentRole}
                    onChange={(e) =>
                      setRespondentRole(e.target.value as RespondentRole)
                    }
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Questions */}
              <div className="space-y-6">
                {survey.questions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="pb-6 border-b border-slate-100 last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="font-mono text-emerald-700 mr-2 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {q.prompt}
                      {q.required && (
                        <span className="text-red-600 ml-1" aria-hidden="true">
                          *
                        </span>
                      )}
                    </p>

                    {q.type === 'rating' && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {[1, 2, 3, 4, 5].map((starVal) => {
                          const selected = draftAnswers[q.id] === starVal;
                          return (
                            <button
                              key={starVal}
                              type="button"
                              onClick={() =>
                                setDraftAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: starVal,
                                }))
                              }
                              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border transition-colors tabular-nums ${
                                selected
                                  ? 'bg-emerald-700 border-emerald-700 text-white'
                                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  selected ? 'fill-white' : 'text-amber-500'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{starVal}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {(q.type === 'multiple_choice' || q.type === 'quiz') && (
                      <div className="mt-3 space-y-2">
                        {(q.options || []).map((opt, optIdx) => {
                          const selected = draftAnswers[q.id] === optIdx;
                          return (
                            <label
                              key={optIdx}
                              className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                                selected
                                  ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium'
                                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                              }`}
                            >
                              <input
                                type="radio"
                                name={`take-${q.id}`}
                                checked={selected}
                                onChange={() =>
                                  setDraftAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: optIdx,
                                  }))
                                }
                                className="h-4 w-4 text-emerald-700 border-slate-300 focus:ring-emerald-600"
                              />
                              <span>{opt}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}

                    {q.type === 'short_text' && (
                      <div className="mt-3">
                        <textarea
                          rows={3}
                          value={String(draftAnswers[q.id] ?? '')}
                          onChange={(e) =>
                            setDraftAnswers((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                          placeholder={
                            lang === 'bn'
                              ? 'আপনার উত্তর এখানে লিখুন...'
                              : 'Write your feedback here...'
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium"
                >
                  <XCircle className="w-4 h-4 shrink-0 text-red-700" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  {lang === 'bn'
                    ? '* চিহ্নিত প্রশ্নগুলোর উত্তর দেওয়া আবশ্যিক'
                    : '* Required questions'}
                </span>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {lang === 'bn' ? 'মতামত জমা দিন' : 'Submit Workshop Survey'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* TAB 3: LIVE VISUAL BREAKDOWN */}
      {activeTab === 'results' && (
        <div id="live-results" className="mt-8 space-y-8 scroll-mt-24">
          {/* Summary KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="p-5">
              <p className="text-xs font-medium text-slate-500">
                {lang === 'bn' ? 'মোট উত্তর' : 'Total Responses'}
              </p>
              <p className="mt-1.5 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
                {analyticsSummary.total}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-slate-500">
                {lang === 'bn' ? 'গড় ওয়ার্কশপ রেটিং' : 'Average Rating'}
              </p>
              <p className="mt-1.5 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
                {analyticsSummary.ratingCount > 0
                  ? `${analyticsSummary.avgRating.toFixed(1)} / 5.0`
                  : '—'}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-slate-500">
                {lang === 'bn' ? 'কুইজ সঠিকতার হার' : 'Quiz Accuracy'}
              </p>
              <p className="mt-1.5 text-2xl font-semibold text-emerald-700 font-mono tabular-nums">
                {analyticsSummary.quizQuestionsCount > 0
                  ? `${analyticsSummary.quizAccuracy}%`
                  : '—'}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-slate-500">
                {lang === 'bn' ? 'অষ্টম শ্রেণির অংশগ্রহণ' : 'Class 8 Participants'}
              </p>
              <p className="mt-1.5 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
                {analyticsSummary.class8Count}
              </p>
            </div>
          </div>

          {/* Filter & Export Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
                <button
                  type="button"
                  onClick={() => setRoleFilter('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    roleFilter === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lang === 'bn' ? 'সকল' : 'All'}
                </button>
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleFilter(r)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      roleFilter === r
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'bn' ? 'উত্তর বা নাম খুঁজুন...' : 'Search responses...'
                  }
                  className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredResponses.length === 0}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'bn' ? 'CSV ডাউনলোড' : 'Export CSV'}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setConfirmState({
                    isOpen: true,
                    title:
                      lang === 'bn'
                        ? 'নমুনা উত্তর রিসেট করবেন?'
                        : 'Reset Responses to Sample Data?',
                    message:
                      lang === 'bn'
                        ? 'নতুন জমা দেওয়া উত্তরগুলো মুছে গিয়ে প্রাথমিক ৮টি ওয়ার্কশপ নমুনা উত্তর ফিরে আসবে।'
                        : 'This will restore the initial 8 Friendship School workshop sample responses.',
                    confirmLabel: lang === 'bn' ? 'রিসেট করুন' : 'Reset Data',
                    action: () => {
                      onResetResponses();
                      setConfirmState((prev) => ({ ...prev, isOpen: false }));
                    },
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'bn' ? 'নমুনা রিসেট' : 'Reset Samples'}</span>
              </button>
            </div>
          </div>

          {/* Empty State */}
          {filteredResponses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
              <p className="text-base font-semibold text-slate-900">
                {lang === 'bn'
                  ? 'এই ফিল্টারে কোনো উত্তর পাওয়া যায়নি'
                  : 'No responses match the current filter'}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {lang === 'bn'
                  ? 'ফিল্টার পরিবর্তন করুন অথবা লাইভ সার্ভে থেকে নতুন উত্তর জমা দিন।'
                  : 'Clear your search filter or submit a new response from the Take Survey tab.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setRoleFilter('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
              >
                {lang === 'bn' ? 'সব উত্তর দেখুন' : 'Clear Filters'}
              </button>
            </div>
          ) : (
            <>
              {/* Visual Breakdown Grid per Question */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {survey.questions.map((q, qIdx) => {
                  // Compute per-question visual breakdown
                  if (q.type === 'multiple_choice' || q.type === 'quiz') {
                    const options = q.options || [];
                    const counts = options.map(
                      (_, optIdx) =>
                        filteredResponses.filter(
                          (r) => r.answers[q.id] === optIdx
                        ).length
                    );
                    const totalAnswered = counts.reduce((a, b) => a + b, 0);

                    return (
                      <div
                        key={q.id}
                        className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                              Q{String(qIdx + 1).padStart(2, '0')} ·{' '}
                              {q.type === 'quiz'
                                ? lang === 'bn'
                                  ? 'কুইজ বিশ্লেষণ'
                                  : 'Graded Quiz'
                                : lang === 'bn'
                                  ? 'বহুনির্বাচনী'
                                  : 'Multiple Choice'}
                            </span>
                            <span className="tabular-nums">
                              {totalAnswered}{' '}
                              {lang === 'bn' ? 'টি উত্তর' : 'responses'}
                            </span>
                          </div>
                          <h3 className="mt-2 text-base font-semibold text-slate-900">
                            {q.prompt}
                          </h3>
                        </div>

                        <div className="mt-5 space-y-3.5">
                          {options.map((opt, optIdx) => {
                            const count = counts[optIdx];
                            const pct =
                              totalAnswered > 0
                                ? Math.round((count / totalAnswered) * 100)
                                : 0;
                            const isCorrectOpt =
                              q.type === 'quiz' &&
                              q.correctOptionIndex === optIdx;

                            return (
                              <div key={optIdx} className="space-y-1.5">
                                <div className="flex items-baseline justify-between gap-3 text-xs">
                                  <span className="text-slate-800 font-medium flex items-center gap-1.5">
                                    <span>{opt}</span>
                                    {isCorrectOpt && (
                                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold shrink-0">
                                        <CheckCircle2
                                          className="w-3.5 h-3.5"
                                          aria-hidden="true"
                                        />
                                        <span>
                                          {lang === 'bn' ? 'সঠিক' : 'Correct'}
                                        </span>
                                      </span>
                                    )}
                                  </span>
                                  <span className="font-mono text-slate-600 tabular-nums shrink-0">
                                    {count} ({pct}%)
                                  </span>
                                </div>
                                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-all duration-300 ${
                                      isCorrectOpt
                                        ? 'bg-emerald-600'
                                        : q.type === 'quiz'
                                          ? 'bg-slate-400'
                                          : 'bg-sky-600'
                                    }`}
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  if (q.type === 'rating') {
                    const values = filteredResponses
                      .map((r) => r.answers[q.id])
                      .filter(
                        (v): v is number =>
                          typeof v === 'number' && v >= 1 && v <= 5
                      );
                    const avg =
                      values.length > 0
                        ? values.reduce((a, b) => a + b, 0) / values.length
                        : 0;

                    return (
                      <div
                        key={q.id}
                        className="bg-white border border-slate-200 rounded-xl p-6"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                            Q{String(qIdx + 1).padStart(2, '0')} ·{' '}
                            {lang === 'bn' ? 'রেটিং স্কেল' : '1–5 Rating'}
                          </span>
                          <span className="tabular-nums">
                            {values.length}{' '}
                            {lang === 'bn' ? 'টি উত্তর' : 'responses'}
                          </span>
                        </div>

                        <h3 className="mt-2 text-base font-semibold text-slate-900">
                          {q.prompt}
                        </h3>

                        <div className="mt-4 flex items-baseline gap-2">
                          <span className="text-3xl font-semibold font-mono text-slate-900 tabular-nums">
                            {avg.toFixed(2)}
                          </span>
                          <span className="text-xs text-slate-500">
                            / 5.00 {lang === 'bn' ? 'গড় স্কোর' : 'average'}
                          </span>
                        </div>

                        <div className="mt-4 space-y-2">
                          {[5, 4, 3, 2, 1].map((score) => {
                            const count = values.filter((v) => v === score).length;
                            const pct =
                              values.length > 0
                                ? Math.round((count / values.length) * 100)
                                : 0;
                            return (
                              <div
                                key={score}
                                className="flex items-center gap-3 text-xs"
                              >
                                <span className="w-10 font-mono text-slate-700 tabular-nums shrink-0">
                                  {score} ★
                                </span>
                                <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-amber-500 rounded-full transition-all duration-300"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                                <span className="w-16 text-right font-mono text-slate-600 tabular-nums shrink-0">
                                  {count} ({pct}%)
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  // Short text feedback card
                  const notes = filteredResponses
                    .map((r) => ({
                      id: r.id,
                      name: r.respondentName,
                      role: r.role,
                      text: String(r.answers[q.id] ?? '').trim(),
                    }))
                    .filter((item) => item.text.length > 0);

                  return (
                    <div
                      key={q.id}
                      className="bg-white border border-slate-200 rounded-xl p-6 lg:col-span-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                          Q{String(qIdx + 1).padStart(2, '0')} ·{' '}
                          {lang === 'bn' ? 'লিখিত মতামত' : 'Written Reflections'}
                        </span>
                        <span className="tabular-nums">
                          {notes.length}{' '}
                          {lang === 'bn' ? 'টি মন্তব্য' : 'comments'}
                        </span>
                      </div>

                      <h3 className="mt-2 text-base font-semibold text-slate-900">
                        {q.prompt}
                      </h3>

                      <div className="mt-4 divide-y divide-slate-100">
                        {notes.map((note) => (
                          <div key={note.id} className="py-3 first:pt-0 last:pb-0">
                            <p className="text-sm text-slate-800 leading-relaxed">
                              “{note.text}”
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {note.name} · {note.role}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Compact Response Log Data Grid */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {lang === 'bn'
                      ? 'অংশগ্রহণকারীদের উত্তর তালিকা'
                      : 'Participant Response Log'}
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {filteredResponses.length}{' '}
                    {lang === 'bn' ? 'টি রেকর্ড' : 'entries'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                        <th className="py-2.5 px-4">
                          {lang === 'bn' ? 'নাম' : 'Participant'}
                        </th>
                        <th className="py-2.5 px-4">
                          {lang === 'bn' ? 'পরিচয়' : 'Role'}
                        </th>
                        <th className="py-2.5 px-4 text-right">
                          {lang === 'bn' ? 'রেটিং' : 'Rating'}
                        </th>
                        <th className="py-2.5 px-4 text-right">
                          {lang === 'bn' ? 'কুইজ স্কোর' : 'Quiz Score'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredResponses.map((r) => {
                        const firstRatingQ = survey.questions.find(
                          (q) => q.type === 'rating'
                        );
                        const ratingVal = firstRatingQ
                          ? r.answers[firstRatingQ.id]
                          : undefined;
                        const quizScore = getQuizScore(r);
                        return (
                          <tr
                            key={r.id}
                            className="hover:bg-slate-50/80 transition-colors"
                          >
                            <td className="py-2.5 px-4 font-medium text-slate-900">
                              {r.respondentName}
                            </td>
                            <td className="py-2.5 px-4 text-slate-600 text-xs">
                              {r.role}
                            </td>
                            <td className="py-2.5 px-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                              {typeof ratingVal === 'number'
                                ? `${ratingVal}.0 / 5`
                                : '—'}
                            </td>
                            <td className="py-2.5 px-4 text-right font-mono text-xs font-medium text-emerald-700 tabular-nums">
                              {quizScore
                                ? `${quizScore.correct} / ${quizScore.total}`
                                : '—'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <ConfirmModal
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel={confirmState.confirmLabel}
        cancelLabel={lang === 'bn' ? 'বাতিল' : 'Cancel'}
        onConfirm={confirmState.action}
        onCancel={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
      />
    </section>
  );
}
