import { DailyStage, StudyStory, SurveyConfig, SurveyResponse } from '../types/workshop';
import heroCampusImg from '../assets/images/friendship_school_campus_1796444920644.jpg';
import studentsGroupStudyImg from '../assets/images/students_group_study_1796444921758.jpg';
import studentsCodingLabImg from '../assets/images/students_coding_lab_1796444923082.jpg';
import studentsOutdoorLearningImg from '../assets/images/students_outdoor_learning_1796444921789.jpg';
import libraryReadingSessionImg from '../assets/images/library_reading_session_1796444921984.jpg';

export const HERO_CAMPUS_IMAGE = heroCampusImg;

export const STUDY_STORIES: StudyStory[] = [
  {
    id: 'group-study',
    indexLabel: '01',
    category: 'classroom',
    categoryLabel: {
      en: 'Classroom & Group Study',
      bn: 'শ্রেণিকক্ষ ও দলগত পড়াশোনা',
    },
    title: {
      en: 'Peer-to-Peer Collaborative Desk Circles',
      bn: 'দলীয় আলোচনা ও সহপাঠী শিক্ষণ পদ্ধতি',
    },
    summary: {
      en: 'Instead of memorizing alone, Friendship School students gather in small wooden desk circles to explain math problems, science concepts, and Bangla literature to one another.',
      bn: 'মুখস্থ বিদ্যার বদলে ফ্রেন্ডশিপ স্কুলের শিক্ষার্থীরা ছোট ছোট দলে বসে গণিত, বিজ্ঞান ও বাংলা পাঠ একে অপরকে বুঝিয়ে পড়াশোনা করে।',
    },
    imageSrc: studentsGroupStudyImg,
    imageAlt: {
      en: 'Friendship School Class 8 students smiling and studying together around a wooden desk with textbooks and notebooks.',
      bn: 'ফ্রেন্ডশিপ স্কুলের অষ্টম শ্রেণির শিক্ষার্থীরা একসাথে কাঠের ডেস্কে বসে পাঠ্যবই ও খাতা নিয়ে পড়াশোনা করছে।',
    },
    scheduleWindow: {
      en: '09:30 AM – 11:15 AM · Core Subjects',
      bn: 'সকাল ৯:৩০ – ১১:১৫ · মূল বিষয়সমূহ',
    },
    studySteps: [
      {
        en: 'Form mixed-ability study groups of 4 to 6 students per table.',
        bn: 'প্রতি টেবিলে ৪ থেকে ৬ জন শিক্ষার্থী নিয়ে মিশ্র-দক্ষতার দল গঠন করা হয়।',
      },
      {
        en: 'Each student summarizes one section in their notebook before group review.',
        bn: 'দলীয় আলোচনার আগে প্রত্যেকে নিজ খাতায় পাঠের মূল অংশ লিখে নেয়।',
      },
      {
        en: 'Teachers circulate to guide tricky questions rather than lecturing nonstop.',
        bn: 'শিক্ষকগণ একটানা বক্তৃতার বদলে শিক্ষার্থীদের কঠিন প্রশ্নগুলো বুঝিয়ে দেন।',
      },
    ],
  },
  {
    id: 'coding-lab',
    indexLabel: '02',
    category: 'coding',
    categoryLabel: {
      en: 'Coding & Digital Lab',
      bn: 'কোডিং ও ডিজিটাল ল্যাব',
    },
    title: {
      en: 'Hands-On Coding & Problem Solving in Class 8',
      bn: 'অষ্টম শ্রেণিতে হাতে-কলমে কোডিং ও প্রজেক্ট চর্চা',
    },
    summary: {
      en: 'In the digital learning room, Class 8 learners like Samiha practice HTML, CSS, logic puzzles, and interactive quizzes—turning school topics into working web projects.',
      bn: 'ডিজিটাল লার্নিং রুমে সামিহার মতো অষ্টম শ্রেণির শিক্ষার্থীরা এইচটিএমএল, সিএসএস, লজিক এবং ইন্টারঅ্যাকটিভ কুইজ তৈরি করে কোডিং শেখে।',
    },
    imageSrc: studentsCodingLabImg,
    imageAlt: {
      en: 'Class 8 girl student guiding classmates on a laptop inside the Friendship School digital learning coding room.',
      bn: 'ফ্রেন্ডশিপ স্কুলের ডিজিটাল লার্নিং রুমে অষ্টম শ্রেণির একজন ছাত্রী ল্যাপটপে সহপাঠীদের কোডিং দেখাচ্ছে।',
    },
    scheduleWindow: {
      en: '11:30 AM – 01:00 PM · ICT & Coding',
      bn: 'সকাল ১১:৩০ – দুপুর ১:০০ · আইসিটি ও কোডিং',
    },
    studySteps: [
      {
        en: 'Pair programming on shared laptops so every student writes and tests code.',
        bn: 'শেয়ার্ড ল্যাপটপে পেয়ার প্রোগ্রামিংয়ের মাধ্যমে সবাই কোড লেখে ও পরীক্ষা করে।',
      },
      {
        en: 'Build real local projects—like school showcases and workshop feedback surveys.',
        bn: 'স্কুল প্রদর্শনী ও ওয়ার্কশপ সার্ভে তৈরির মতো বাস্তবমুখী প্রজেক্ট বানানো হয়।',
      },
      {
        en: 'Debug together and present working demos to classmates at the end of class.',
        bn: 'ক্লাসের শেষে সবাই মিলে ভুল খুঁজে ঠিক করে এবং সহপাঠীদের সামনে প্রজেক্ট উপস্থাপন করে।',
      },
    ],
  },
  {
    id: 'outdoor-science',
    indexLabel: '03',
    category: 'outdoor',
    categoryLabel: {
      en: 'Outdoor & Library',
      bn: 'প্রকৃতি ও পাঠাগার',
    },
    title: {
      en: 'Nature-Based Science & Courtyard Observation',
      bn: 'প্রকৃতির মাঝে বিজ্ঞান ও পর্যবেক্ষণভিত্তিক শিক্ষা',
    },
    summary: {
      en: 'Surrounded by trees and river breezes, students bring magnifying glasses and field notebooks into the shaded courtyard to study leaves, soil ecosystems, and climate resilience.',
      bn: 'গাছপালা ও নদীর বাতাসে ঘেরা খোলা উঠানে শিক্ষার্থীরা আতশ কাচ ও নোটবুক নিয়ে পাতা, মাটি ও পরিবেশ বিজ্ঞান হাতে-কলমে পর্যবেক্ষণ করে।',
    },
    imageSrc: studentsOutdoorLearningImg,
    imageAlt: {
      en: 'Friendship School teacher guiding students outdoors at a wooden table with plant samples and magnifying glasses.',
      bn: 'ফ্রেন্ডশিপ স্কুলের শিক্ষিকা খোলা উঠানে কাঠের টেবিলে শিক্ষার্থীদের উদ্ভিদের নমুনা ও আতশ কাচ দিয়ে বিজ্ঞান শেখাচ্ছেন।',
    },
    scheduleWindow: {
      en: '02:00 PM – 03:00 PM · Field Science',
      bn: 'দুপুর ২:০০ – ৩:০০ · মাঠ পর্যায়ে বিজ্ঞান',
    },
    studySteps: [
      {
        en: 'Collect fallen leaves and water samples around the eco-campus.',
        bn: 'পরিবেশবান্ধব ক্যাম্পাস থেকে ঝরে পড়া পাতা ও পানির নমুনা সংগ্রহ করা হয়।',
      },
      {
        en: 'Sketch observations and record measurements in bilingual field journals.',
        bn: 'পর্যবেক্ষণের ছবি এঁকে ও মাপজোখ লিখে বাংলা ও ইংরেজিতে নোট তৈরি করা হয়।',
      },
      {
        en: 'Connect textbook biology directly to local riverine life and agriculture.',
        bn: 'পাঠ্যবইয়ের জীববিজ্ঞানকে স্থানীয় নদী ও কৃষিজীবনের সাথে যুক্ত করে শেখা হয়।',
      },
    ],
  },
  {
    id: 'library-circle',
    indexLabel: '04',
    category: 'outdoor',
    categoryLabel: {
      en: 'Outdoor & Library',
      bn: 'প্রকৃতি ও পাঠাগার',
    },
    title: {
      en: 'Sunlit Terracotta Library & Reading Circles',
      bn: 'আলো-বাতাসময় পাঠাগার ও পাঠচক্র',
    },
    summary: {
      en: 'Perforated brick walls keep the Friendship School library naturally cool and bright while students read Bengali literature, English stories, and coding reference guides.',
      bn: 'জালি ইটের দেয়ালে তৈরি প্রাকৃতিক আলো-বাতাসের পাঠাগারে শিক্ষার্থীরা বাংলা সাহিত্য, ইংরেজি গল্প এবং কোডিংয়ের সহায়ক বই পড়ে।',
    },
    imageSrc: libraryReadingSessionImg,
    imageAlt: {
      en: 'Students sitting at a wooden library table reading books beside sunlit perforated brick walls and wooden bookshelves.',
      bn: 'আলোঝলমলে জালি ইটের দেয়াল ও কাঠের বইয়ের তাকের পাশে বসে শিক্ষার্থীরা বই পড়ছে ও নোট তৈরি করছে।',
    },
    scheduleWindow: {
      en: '03:15 PM – 04:15 PM · Reading Club',
      bn: 'বিকাল ৩:১৫ – ৪:১৫ · পাঠচক্র ও নোট তৈরি',
    },
    studySteps: [
      {
        en: 'Choose one story or science article each week for shared reading.',
        bn: 'প্রতি সপ্তাহে একসাথে পড়ার জন্য একটি গল্প বা বিজ্ঞান প্রবন্ধ বেছে নেওয়া হয়।',
      },
      {
        en: 'Write three key takeaways and two questions to ask classmates.',
        bn: 'পড়া শেষে তিনটি মূল শিক্ষা ও সহপাঠীদের জন্য দুটি প্রশ্ন লিখে রাখা হয়।',
      },
      {
        en: 'Practice confident reading aloud in both Bangla and English.',
        bn: 'বাংলা ও ইংরেজি উভয় ভাষায় স্পষ্ট উচ্চারণে পাঠ অনুশীলন করা হয়।',
      },
    ],
  },
];

export const DAILY_STAGES: DailyStage[] = [
  {
    id: 'assembly',
    stepNumber: '01',
    time: { en: '08:45 AM', bn: 'সকাল ৮:৪৫' },
    title: { en: 'Morning Courtyard Gathering', bn: 'সকালের প্রাত্যহিক সমাবেশ' },
    subtitle: {
      en: 'Mindfulness, ethics, and daily learning goals',
      bn: 'নৈতিক শিক্ষা ও দিনের লক্ষ্য নির্ধারণ',
    },
    methodDetail: {
      en: 'Students begin the morning beneath the open sky along the brick walkways, sharing community news, environmental care habits, and their study focus for the day.',
      bn: 'শিক্ষার্থীরা খোলা আকাশের নিচে ইটের চত্বরে সমবেত হয়ে শপথ, পরিবেশ সচেতনতা ও সারাদিনের পড়াশোনার লক্ষ্য নিয়ে দিন শুরু করে।',
    },
    studentRole: {
      en: 'Class captains lead warm-up reflections and attendance check-ins.',
      bn: 'শ্রেণি প্রতিনিধিরা উপস্থিতি নিশ্চিত করে ও দিনের মূল ভাবনা তুলে ধরে।',
    },
    keyHabit: {
      en: 'Punctuality & shared responsibility for campus gardens',
      bn: 'সময়ানুবর্তিতা ও ক্যাম্পাস বাগানের যত্ন নেওয়া',
    },
    quickCheckQuestion: {
      en: 'What is the main goal of the morning gathering?',
      bn: 'সকালের সমাবেশের প্রধান উদ্দেশ্য কী?',
    },
    quickCheckOptions: [
      { en: 'Align daily study goals and values together', bn: 'একসাথে দিনের পড়াশোনার লক্ষ্য ও মূল্যবোধ ঠিক করা' },
      { en: 'Hold final written exams every morning', bn: 'প্রতিদিন সকালে লিখিত পরীক্ষা নেওয়া' },
      { en: 'Skip outdoor activities', bn: 'মাঠের কার্যক্রম বন্ধ রাখা' },
    ],
    correctIndex: 0,
  },
  {
    id: 'peer-study',
    stepNumber: '02',
    time: { en: '09:30 AM', bn: 'সকাল ৯:৩০' },
    title: { en: 'Collaborative Classroom Study', bn: 'শ্রেণিকক্ষে দলগত পড়াশোনা' },
    subtitle: {
      en: 'Active problem solving instead of silent rote memorization',
      bn: 'মুখস্থ করার বদলে বুঝে সমস্যার সমাধান',
    },
    methodDetail: {
      en: 'In ventilated brick-and-bamboo classrooms, Class 8 students sit in mixed-skill groups. Explaining a concept to a friend helps reinforce understanding for everyone at the table.',
      bn: 'আলো-বাতাসপূর্ণ শ্রেণিকক্ষে অষ্টম শ্রেণির শিক্ষার্থীরা ছোট দলে বসে। একজন আরেকজনকে বুঝিয়ে দেওয়ার মাধ্যমে সবার ধারণা আরও স্পষ্ট হয়।',
    },
    studentRole: {
      en: 'Students rotate as note-taker, explainer, and question-asker.',
      bn: 'শিক্ষার্থীরা পালাক্রমে নোট লেখক, ব্যাখ্যাকারী ও প্রশ্নকর্তার ভূমিকা পালন করে।',
    },
    keyHabit: {
      en: 'Peer explanation & handwritten concept maps',
      bn: 'সহপাঠীকে বুঝিয়ে দেওয়া ও হাতে নোট তৈরি',
    },
    quickCheckQuestion: {
      en: 'Why do Friendship School students study in desk circles?',
      bn: 'ফ্রেন্ডশিপ স্কুলের শিক্ষার্থীরা কেন গোল হয়ে দলে বসে পড়ে?',
    },
    quickCheckOptions: [
      { en: 'To help each other understand ideas actively', bn: 'একে অপরকে সক্রিয়ভাবে বিষয়টি বুঝতে সাহায্য করার জন্য' },
      { en: 'To avoid talking to classmates', bn: 'সহপাঠীদের সাথে কথা না বলার জন্য' },
      { en: 'Because there are no teachers', bn: 'কারণ শ্রেণিকক্ষে কোনো শিক্ষক থাকেন না' },
    ],
    correctIndex: 0,
  },
  {
    id: 'coding-session',
    stepNumber: '03',
    time: { en: '11:30 AM', bn: 'সকাল ১১:৩০' },
    title: { en: 'Digital & Coding Workshop', bn: 'ডিজিটাল ও কোডিং ওয়ার্কশপ' },
    subtitle: {
      en: 'Where Class 8 students build web pages, logic games, and surveys',
      bn: 'যেখানে অষ্টম শ্রেণির শিক্ষার্থীরা ওয়েবসাইট, লজিক ও সার্ভে তৈরি করে',
    },
    methodDetail: {
      en: 'Powered by solar energy and guided ICT mentors, students learn structured thinking—breaking big problems into small steps, writing clean code, and building interactive tools for their school.',
      bn: 'সৌরবিদ্যুৎ চালিত ডিজিটাল ল্যাবে শিক্ষার্থীরা বড় সমস্যাকে ছোট ধাপে ভাগ করে কোড লেখা এবং স্কুলের জন্য উপযোগী ওয়েব প্রজেক্ট তৈরি করতে শেখে।',
    },
    studentRole: {
      en: 'Samiha and classmates pair up to write, test, and present code.',
      bn: 'সামিহা ও তার সহপাঠীরা জুটি বেঁধে কোড লেখে, পরীক্ষা করে ও উপস্থাপন করে।',
    },
    keyHabit: {
      en: 'Learning by building & testing real projects',
      bn: 'বাস্তব প্রজেক্ট তৈরি ও পরীক্ষার মাধ্যমে শেখা',
    },
    quickCheckQuestion: {
      en: 'How do Class 8 students practice coding in the digital room?',
      bn: 'ডিজিটাল রুমে অষ্টম শ্রেণির শিক্ষার্থীরা কীভাবে কোডিং চর্চা করে?',
    },
    quickCheckOptions: [
      { en: 'By only reading printed manuals without laptops', bn: 'ল্যাপটপ ছাড়া শুধু বই পড়ে' },
      { en: 'By pair programming and building interactive projects', bn: 'জুটি বেঁধে কোড লিখে ও ইন্টারঅ্যাকটিভ প্রজেক্ট বানিয়ে' },
      { en: 'By memorizing binary numbers all day', bn: 'সারাদিন শুধু বাইনারি সংখ্যা মুখস্থ করে' },
    ],
    correctIndex: 1,
  },
  {
    id: 'outdoor-lab',
    stepNumber: '04',
    time: { en: '02:00 PM', bn: 'দুপুর ২:০০' },
    title: { en: 'Courtyard Science & Library Review', bn: 'উঠানে বিজ্ঞান পর্যবেক্ষণ ও পাঠাগার' },
    subtitle: {
      en: 'Connecting nature, reading, and post-session reflection',
      bn: 'প্রকৃতি, পাঠাভ্যাস ও দিনের পাঠ মূল্যায়নের সমন্বয়',
    },
    methodDetail: {
      en: 'Afternoons balance outdoor scientific observation under the banyan shade with quiet reading in the sunlit library—followed by short workshop feedback quizzes to check what everyone learned.',
      bn: 'বিকালে গাছের ছায়ায় বিজ্ঞান পর্যবেক্ষণ ও পাঠাগারে বই পড়ার পর শিক্ষার্থীরা ছোট কুইজ ও মতামতের মাধ্যমে সারাদিনের শেখা যাচাই করে।',
    },
    studentRole: {
      en: 'Students record observations and complete quick reflection surveys.',
      bn: 'শিক্ষার্থীরা পর্যবেক্ষণ খাতায় লেখে ও পাঠ মূল্যায়ন ফর্ম পূরণ করে।',
    },
    keyHabit: {
      en: 'Field observation + reflective self-assessment',
      bn: 'মাঠ পর্যবেক্ষণ ও নিজস্ব শেখার মূল্যায়ন',
    },
    quickCheckQuestion: {
      en: 'What follows the afternoon science & library sessions?',
      bn: 'বিকালের বিজ্ঞান ও পাঠাগার চর্চার পর কী করা হয়?',
    },
    quickCheckOptions: [
      { en: 'A post-session reflection survey and quick quiz', bn: 'পাঠ-পরবর্তী মতামত সার্ভে ও সংক্ষিপ্ত কুইজ' },
      { en: 'Closing the library permanently', bn: 'পাঠাগার স্থায়ীভাবে বন্ধ করে দেওয়া' },
      { en: 'Leaving notebooks blank', bn: 'নোটবুক খালি রাখা' },
    ],
    correctIndex: 0,
  },
];

export const DEFAULT_SURVEY_EN: SurveyConfig = {
  id: 'friendship-coding-workshop-2026',
  title: 'Friendship School Coding & Study Workshop Feedback',
  description:
    'Post-session feedback and quick comprehension quiz created for Samiha Jannatul Akter’s Class 8 Friendship School showcase.',
  sessionDate: 'December 2026',
  hostName: 'Samiha Jannatul Akter (Class 8)',
  questions: [
    {
      id: 'q-rating',
      type: 'rating',
      prompt: 'How engaging was today’s Friendship School coding & study workshop?',
      required: true,
    },
    {
      id: 'q-study-method',
      type: 'multiple_choice',
      prompt: 'Which Friendship School learning method inspired you most today?',
      required: true,
      options: [
        'Peer-to-peer collaborative desk circles',
        'Class 8 digital coding & project lab',
        'Outdoor courtyard science observation',
        'Sunlit terracotta library reading club',
      ],
    },
    {
      id: 'q-quiz-architecture',
      type: 'quiz',
      prompt: 'Quiz: Why do Friendship School classrooms use perforated brick and bamboo walls?',
      required: true,
      options: [
        'For natural ventilation, daylight, and flood resilience',
        'To block all sunlight from entering the room',
        'Only for winter snowstorms',
      ],
      correctOptionIndex: 0,
    },
    {
      id: 'q-quiz-coding',
      type: 'quiz',
      prompt: 'Quiz: How do Class 8 students like Samiha learn coding effectively in the digital lab?',
      required: true,
      options: [
        'By memorizing syntax silently without running code',
        'By pair programming and building real interactive web projects',
        'By avoiding teamwork',
      ],
      correctOptionIndex: 1,
    },
    {
      id: 'q-feedback',
      type: 'short_text',
      prompt: 'Share one idea or topic you want to build in our next coding session:',
      required: false,
    },
  ],
};

export const DEFAULT_SURVEY_BN: SurveyConfig = {
  id: 'friendship-coding-workshop-2026',
  title: 'ফ্রেন্ডশিপ স্কুল কোডিং ও পাঠাভ্যাস ওয়ার্কশপ ফিডব্যাক',
  description:
    'অষ্টম শ্রেণির শিক্ষার্থী সামিহা জান্নাতুল আক্তারের ফ্রেন্ডশিপ স্কুল প্রজেক্টের সেশন-পরবর্তী মতামত সার্ভে ও কুইজ।',
  sessionDate: 'ডিসেম্বর ২০২৬',
  hostName: 'সামিহা জান্নাতুল আক্তার (অষ্টম শ্রেণি)',
  questions: [
    {
      id: 'q-rating',
      type: 'rating',
      prompt: 'আজকের ফ্রেন্ডশিপ স্কুল কোডিং ও পড়াশোনা বিষয়ক ওয়ার্কশপটি কেমন লেগেছে?',
      required: true,
    },
    {
      id: 'q-study-method',
      type: 'multiple_choice',
      prompt: 'ফ্রেন্ডশিপ স্কুলের কোন পড়াশোনার পদ্ধতিটি তোমার সবচেয়ে বেশি ভালো লেগেছে?',
      required: true,
      options: [
        'দলীয় আলোচনা ও সহপাঠী শিক্ষণ পদ্ধতি',
        'অষ্টম শ্রেণির ডিজিটাল কোডিং ও প্রজেক্ট ল্যাব',
        'উঠানে প্রকৃতি ও বিজ্ঞান পর্যবেক্ষণ',
        'আলো-বাতাসময় পাঠাগার ও পাঠচক্র',
      ],
    },
    {
      id: 'q-quiz-architecture',
      type: 'quiz',
      prompt: 'কুইজ: ফ্রেন্ডশিপ স্কুলের শ্রেণিকক্ষগুলো বাঁশ ও জালি ইট দিয়ে তৈরি করা হয় কেন?',
      required: true,
      options: [
        'প্রাকৃতিক আলো-বাতাস ও পরিবেশবান্ধব টেকসই গঠনের জন্য',
        'ঘরের ভেতরে সব আলো বন্ধ রাখার জন্য',
        'শুধুমাত্র শীতের তুষারপাতের জন্য',
      ],
      correctOptionIndex: 0,
    },
    {
      id: 'q-quiz-coding',
      type: 'quiz',
      prompt: 'কুইজ: সামিহা ও অষ্টম শ্রেণির শিক্ষার্থীরা কীভাবে ডিজিটাল ল্যাবে কোডিং শেখে?',
      required: true,
      options: [
        'কোড রান না করে শুধু মুখস্থ করে',
        'জুটি বেঁধে কোড লিখে ও বাস্তব ওয়েব প্রজেক্ট তৈরি করে',
        'দলগত কাজ এড়িয়ে চলে',
      ],
      correctOptionIndex: 1,
    },
    {
      id: 'q-feedback',
      type: 'short_text',
      prompt: 'পরবর্তী কোডিং সেশনে তুমি কোন প্রজেক্ট বা বিষয় নিয়ে কাজ করতে চাও?',
      required: false,
    },
  ],
};

export const INITIAL_RESPONSES: SurveyResponse[] = [
  {
    id: 'resp-1',
    respondentName: 'Samiha Jannatul Akter',
    role: 'Class 8 Student',
    submittedAt: '2026-12-04T10:15:00Z',
    answers: {
      'q-rating': 5,
      'q-study-method': 1,
      'q-quiz-architecture': 0,
      'q-quiz-coding': 1,
      'q-feedback': 'Building a bilingual science quiz app for Class 8 students!',
    },
  },
  {
    id: 'resp-2',
    respondentName: 'Nusrat Jahan',
    role: 'Class 8 Student',
    submittedAt: '2026-12-04T10:18:00Z',
    answers: {
      'q-rating': 5,
      'q-study-method': 0,
      'q-quiz-architecture': 0,
      'q-quiz-coding': 1,
      'q-feedback': 'More group coding challenges in Bangla and English.',
    },
  },
  {
    id: 'resp-3',
    respondentName: 'Tanvir Ahmed',
    role: 'Class 8 Student',
    submittedAt: '2026-12-04T10:21:00Z',
    answers: {
      'q-rating': 4,
      'q-study-method': 1,
      'q-quiz-architecture': 0,
      'q-quiz-coding': 1,
      'q-feedback': 'I want to learn how charts animate with JavaScript.',
    },
  },
  {
    id: 'resp-4',
    respondentName: 'Farhana Yasmin',
    role: 'Teacher',
    submittedAt: '2026-12-04T10:25:00Z',
    answers: {
      'q-rating': 5,
      'q-study-method': 2,
      'q-quiz-architecture': 0,
      'q-quiz-coding': 1,
      'q-feedback': 'Connecting outdoor biology observations directly to student coding projects works wonderfully.',
    },
  },
  {
    id: 'resp-5',
    respondentName: 'Rafiqul Islam',
    role: 'Class 8 Student',
    submittedAt: '2026-12-04T10:28:00Z',
    answers: {
      'q-rating': 4,
      'q-study-method': 3,
      'q-quiz-architecture': 1,
      'q-quiz-coding': 1,
      'q-feedback': 'Digital library catalog for our school books.',
    },
  },
  {
    id: 'resp-6',
    respondentName: 'Meherun Nesa',
    role: 'Class 8 Student',
    submittedAt: '2026-12-04T10:33:00Z',
    answers: {
      'q-rating': 5,
      'q-study-method': 1,
      'q-quiz-architecture': 0,
      'q-quiz-coding': 1,
      'q-feedback': 'Interactive math geometry visualizer for Class 8.',
    },
  },
  {
    id: 'resp-7',
    respondentName: 'Mahmudul Hasan',
    role: 'Workshop Guest',
    submittedAt: '2026-12-04T10:38:00Z',
    answers: {
      'q-rating': 5,
      'q-study-method': 0,
      'q-quiz-architecture': 0,
      'q-quiz-coding': 0,
      'q-feedback': 'Impressive teamwork and clarity from the Class 8 coding students.',
    },
  },
  {
    id: 'resp-8',
    respondentName: 'Sadia Afrin',
    role: 'Class 8 Student',
    submittedAt: '2026-12-04T10:42:00Z',
    answers: {
      'q-rating': 4,
      'q-study-method': 2,
      'q-quiz-architecture': 0,
      'q-quiz-coding': 1,
      'q-feedback': 'Weather & river water tracker made by our coding club.',
    },
  },
];
