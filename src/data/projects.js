import {
  IconBriefcase,
  IconFileSearch,
  IconIdBadge2,
  IconLanguage,
  IconMapRoute,
  IconPencil,
  IconWalk,
} from '@tabler/icons-react';
import okalife from '../assets/okalife.svg';
import paisora from '../assets/paisora.webp';
import im1 from '../assets/im1.png';

const repo = (name) => `https://github.com/Mahesh0843/${name}`;

export const featured = [
  {
    title: 'Okalife',
    status: 'In progress',
    description:
      'A care app that connects a patient with the family looking after them. It handles medicine reminders, dose and fluid tracking, appointments and reports, keeps working offline, and alerts caregivers when something is missed. It has an AI food check too.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript', 'Capacitor', 'Docker'],
    cover: { icon: okalife, color: '#0f766e', tagline: 'A little care. A better life.' },
  },
  {
    title: 'Paisora AI',
    description:
      'An Android app that turns bank SMS into a private spending ledger, kept on your phone. It sorts transactions into categories, tracks budgets, spots recurring payments, and has an optional AI copilot you can ask about your spending.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Kotlin'],
    image: paisora,
    link: 'https://mahesh0843.github.io/paisora-landing/',
    code: repo('Paisora-AI'),
  },
];

export const latest = [
  {
    title: 'StepLock',
    description:
      'Keeps your phone locked until you walk. Reads steps from Fitbit through Health Connect or from the phone itself, with daily goals, a step bank, streaks and a strict mode.',
    tags: ['Kotlin', 'Jetpack Compose', 'Health Connect'],
    icon: IconWalk,
    link: repo('StepLock'),
  },
  {
    title: 'PadNotes',
    status: 'In progress',
    description:
      'A handwriting app for the Xiaomi Pad 7 and Focus Pen. Notebooks, pressure-aware ink, lasso, palm rejection, and PDFs you can import, write on and export.',
    tags: ['Kotlin', 'Jetpack Compose'],
    icon: IconPencil,
    link: repo('notes-app'),
  },
  {
    title: 'AutoKYC',
    description:
      'A team of AI agents for identity checks. They read Aadhaar and PAN documents, match faces, score risk, and write up the decision as a PDF report.',
    tags: ['Python', 'LangGraph', 'FastAPI', 'Streamlit'],
    icon: IconIdBadge2,
    link: repo('AutoKYC'),
  },
  {
    title: 'JobPilot',
    status: 'Prototype',
    description:
      'A Chrome extension that fills in job applications from a profile stored in your browser, with a local resume parser. You always review and submit yourself.',
    tags: ['TypeScript', 'Python', 'FastAPI'],
    icon: IconBriefcase,
    link: repo('jobpilot'),
  },
];

export const more = [
  {
    title: 'Travel Itinerary AI',
    description:
      'Plans a trip from your dates, budget and interests. An agent workflow finds places, checks the weather, orders the days and puts them on a map.',
    tags: ['Python', 'LangGraph', 'Gemini', 'MongoDB'],
    icon: IconMapRoute,
    link: repo('TravelItinearyAI'),
  },
  {
    title: 'DocQuery',
    description:
      'Upload your documents and ask questions about them. Answers come from the passages that match, found with vector search.',
    tags: ['React', 'Express', 'MongoDB', 'Gemini'],
    icon: IconFileSearch,
    link: repo('DocQueryy'),
  },
  {
    title: 'Telugu DOCX',
    description:
      'Turns English physical science question papers, as PDFs or photos, into Telugu Word files that keep the original numbering and marks.',
    tags: ['React', 'Express', 'OCR', 'Gemini'],
    icon: IconLanguage,
    link: repo('Telugu-DOCX'),
  },
  {
    title: 'TicXchange',
    description: 'A ticket exchange where people buy, sell and trade event tickets.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    image: im1,
    link: 'https://ticxchange.netlify.app/',
  },
];
