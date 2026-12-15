// Everything shown on the site lives in this file.
// Edit the text here; the components only handle layout.

export const site = {
  url: "https://portfolio-n-5uz6.vercel.app",
  name: "Nihal Yadav",
  role: "AI Trainer & Code Evaluator",
  tagline: "LLM evaluation, rubrics and automated grading",
  location: "Ghaziabad, India",
  timezone: "IST, UTC+5:30",
  email: "nihalofficial156@gmail.com",
  // Inbox the contact form forwards to through FormSubmit. FormSubmit only delivers to
  // an address after a one-time activation, so this stays on the already-activated inbox.
  // To switch it to `email` above: change it, send one test message from the live site,
  // then click the activation link FormSubmit emails to that address.
  formInbox: "ynihal494@gmail.com",
  // null = resume locked: both resume buttons show a lock and don't open anything.
  // To unlock: put the PDF in client/public/ and set this to its path, e.g. "/Nihal-Yadav-Resume.pdf".
  // Anything in client/public/ is reachable by direct link, so keep the PDF out of there while locked.
  resumeUrl: null as string | null,
  availability: "Available 30–40 hrs/week · overlaps US time zones",
  headline: "I evaluate frontier LLMs and coding agents, and build the graders that score them.",
  intro:
    "AI trainer with 1.5 years of experience at Handshake AI and AfterQuery. I write agentic coding and computer-use benchmark tasks, build deterministic graders, calibrate difficulty against live models and work out why model outputs fail. B.Tech AI/ML graduate from AKGEC, strong in Python, JavaScript and C++.",
  socials: [
    { label: "GitHub", href: "https://github.com/NIHAL670", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nihal-yadav-5131582b8",
      icon: "linkedin",
    },
    { label: "Hugging Face", href: "https://huggingface.co/NIHAL670", icon: "huggingface" },
    // href null = shown without a link.
    { label: "LeetCode", href: null as string | null, icon: "leetcode" },
  ],
};

export const stats = [
  { value: "1.5 yrs", label: "Evaluating frontier LLMs" },
  { value: "12 of 13", label: "Benchmark tasks approved" },
  { value: "100+", label: "Rubric checks in larger graders" },
  { value: "550+", label: "LeetCode and Codeforces problems" },
];

export type Experience = {
  company: string;
  logo?: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    company: "Handshake AI Fellowship",
    logo: "handshake",
    role: "AI Trainer, Software Engineering and LLM Evaluation",
    period: "Jul 2025 — Present",
    location: "Remote · Contract",
    points: [
      "Authored 5 multi-file software engineering tasks (frontend and systems-level) for a frontier agentic coding benchmark that tests how well AI models write and fix real code. All 5 cleared the project's quality gates.",
      "Built a deterministic grading harness for each task, pairing a reference solution with an automated rubric of 100+ checks on larger tasks so every model response is scored reproducibly.",
      "Calibrated difficulty by running candidate LLMs and comparing pass rates across test setups, then tuned each task to a target pass-rate band that separates strong models from weak ones.",
      "Reviewed failing model runs to separate genuine model errors from specification defects, and wrote concise pass/fail justifications. Found and removed a recurring spec-vs-reference contradiction that was producing false-negative grades.",
    ],
    stack: ["LLM evaluation", "Rubric design", "Automated grading", "Python", "JavaScript"],
  },
  {
    company: "AfterQuery",
    role: "Expert, AI Agent Benchmark Tasks",
    period: "Jun 2025 — May 2026",
    location: "Remote · Contract",
    points: [
      "Shipped 7 expert tasks through a strict multi-stage review pipeline (7 of 8 submissions approved). Each task captured hard, realistic computer work that current frontier AI agents cannot complete.",
      "Packaged each task in the Harbor format: a precise instruction, a containerised environment, a sealed verifier that grades the agent's final result, and a reference solution where required.",
    ],
    stack: ["Agent benchmarks", "Harbor", "Containers", "Verifiers"],
  },
  {
    company: "Infosys Springboard",
    logo: "infosys",
    role: "Machine Learning Intern",
    period: "Apr 2025 — Jan 2026",
    location: "Remote",
    points: [
      "Built and deployed a Streamlit crypto price-forecasting app with multi-step forecasts and confidence intervals.",
      "Engineered time-series features from historical OHLCV data via the Yahoo Finance API, with sliding-window preprocessing and MinMax scaling for the LSTM inputs.",
      "Compared LSTM, GRU, Random Forest and XGBoost; the best model cut RMSE by 20–30% against a naive baseline.",
      "Completed the internship with distinction.",
    ],
    stack: ["Python", "TensorFlow", "scikit-learn", "XGBoost", "Streamlit"],
  },
];

export type Project = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  points: string[];
  decision?: { title: string; body: string };
  stack: string[];
  links: { label: string; href: string }[];
  // Shown as a row of figures under the project. Leave the array empty to hide it.
  metrics: { value: string; label: string }[];
  // Either a screenshot of the live app, or the pipeline drawn as steps.
  image?: string;
  pipeline?: string[];
};

export const projects: Project[] = [
  {
    slug: "ironwall",
    title: "IronWall AI",
    context: "Speech deepfake detection · Preprint, Oct 2026",
    summary:
      "Listens to an uploaded clip or a live microphone and decides whether the voice is human or AI-generated, including clips where only part of the speech is synthetic, with a confidence score and a short written explanation of the verdict.",
    points: [
      "Chunk-level, explainable pipeline for real-time detection of fully and partially synthetic speech. Audio is scored in 5 s sliding windows with a 2.5 s stride, so a short synthetic segment can't hide inside otherwise real speech.",
      "Fine-tuned wav2vec2-large-xlsr-53 (300M parameters) on 2× T4 GPUs to 89% accuracy. Supports English, Hindi, Tamil, Telugu and Malayalam.",
      "Served through async FastAPI with cross-request dynamic batching, live-microphone streaming and a React dashboard.",
    ],
    decision: {
      title: "A 20% trimmed mean instead of max(score) > threshold",
      body: "A single window spiking on a cough, a clipped sample or a codec artifact was enough to flag a whole clip. Aggregating the window scores with a 20% trimmed mean discards those outliers, which cut most of the false positives.",
    },
    stack: ["wav2vec2", "TensorFlow", "Hugging Face", "FastAPI", "React", "Docker"],
    metrics: [
      { value: "89%", label: "Accuracy" },
      { value: "300M", label: "Parameters fine-tuned" },
      { value: "5 s", label: "Window, 2.5 s stride" },
      { value: "5", label: "Languages supported" },
    ],
    links: [
      { label: "Paper", href: "https://doi.org/10.5281/zenodo.23755056" },
      { label: "Source", href: "https://github.com/NIHAL670/DEEP-FAKE-DETECTION-MODEL" },
    ],
    pipeline: [
      "Upload or live mic",
      "5 s windows, 2.5 s stride",
      "wav2vec2-large-XLSR-53",
      "Async FastAPI, dynamic batching",
      "20% trimmed-mean verdict",
    ],
  },
  {
    slug: "smart-agriculture",
    title: "Smart Agriculture AI",
    context: "Crop recommendation and plant disease detection",
    summary:
      "One tool for crop selection, fertilizer advice and leaf disease detection, deployed on Hugging Face Spaces with Docker.",
    points: [
      "Multi-class crop classifier trained on soil NPK, pH, temperature, humidity and rainfall. Returns the top three crops with confidence scores.",
      "CNN leaf disease detector for rice, maize, cotton, banana, tomato and potato, with treatment suggestions for each detected disease.",
    ],
    decision: {
      title: "Calibrated probabilities over raw softmax",
      body: "Calibration needed a held-out set, which cost about 15% of the training data. For advice that can cost a farmer a season, a confidence score that matches real accuracy was worth more than the extra data.",
    },
    stack: ["scikit-learn", "CNN", "TensorFlow", "Keras", "Streamlit", "Docker"],
    metrics: [
      { value: "89%", label: "Crop recommender test accuracy" },
      { value: "92%", label: "Leaf disease validation accuracy" },
      { value: "7", label: "Crop types" },
      { value: "6", label: "Plant species" },
    ],
    links: [
      {
        label: "Live demo",
        href: "https://ai-powered-crop-prediction-and-disease-detection-model-akzxt96.streamlit.app/",
      },
      {
        label: "Source",
        href: "https://github.com/NIHAL670/AI-powered-crop-prediction-and-disease-detection-model",
      },
    ],
    image: "/work/crop.webp",
  },
  {
    slug: "voxledger",
    title: "VoxLedger AI",
    context: "Voice commands for spreadsheets",
    summary:
      "Say a plain-English command against a ledger. VoxLedger writes the Pandas code, runs it in a sandbox, shows a before/after view and exports a matching Excel VBA macro.",
    points: [
      "Speech is transcribed with Whisper on Groq. Llama 3.3 70B generates the code with the sheet's live schema and sample rows in the prompt.",
      "Groq JSON mode and Pydantic validate every response before anything runs. Generated code executes in a restricted namespace.",
      "The sample data follows Indian accounting conventions: April–March financial year, GST and TDS columns.",
    ],
    stack: ["Python", "Pandas", "Pydantic", "Streamlit"],
    metrics: [
      // { value: "—", label: "Commands that ran first try" },
      // { value: "— s", label: "Voice to result" },
    ],
    links: [
      {
        label: "Live demo",
        href: "https://capstone-project1-ui6559rsmwwdymgffm5nxr.streamlit.app",
      },
      { label: "Source", href: "https://github.com/NIHAL670/Capstone-project1" },
    ],
    image: "/work/vox.webp",
  },
  {
    slug: "crypto",
    title: "Crypto Price Forecasting",
    context: "Infosys Springboard internship",
    summary:
      "Multi-step price forecasts for major cryptocurrencies with confidence intervals, so the uncertainty is visible next to the prediction.",
    points: [
      "Features engineered from historical OHLCV data. Sliding-window sequences feed the recurrent models.",
      "Interactive dashboard to pick a coin, set the horizon and compare models.",
    ],
    decision: {
      title: "Benchmark four models before choosing one",
      body: "Sweeping LSTM, GRU, Random Forest and XGBoost took four times the training time, but it showed Random Forest beating LSTM on short windows. That changed which model the app uses by default.",
    },
    stack: ["TensorFlow", "Keras", "scikit-learn", "Streamlit"],
    metrics: [
      { value: "4", label: "Models benchmarked" },
      { value: "20–30%", label: "Lower RMSE than a naive baseline" },
    ],
    links: [
      {
        label: "Live demo",
        href: "https://cryptoppredictionmodel-cqxjzk68cpcugixbppt8vt.streamlit.app",
      },
      { label: "Source", href: "https://github.com/NIHAL670/cryptop_prediction_model" },
    ],
    pipeline: [
      "Yahoo Finance OHLCV",
      "Sliding windows, MinMax",
      "LSTM · GRU · RF · XGBoost",
      "RMSE / MAE benchmark",
      "Forecast with intervals",
    ],
  },
];

export const otherProjects = [
  {
    title: "Sarsa Digital",
    description:
      "Co-founded a small web studio building fast, custom React sites for local businesses.",
    href: "https://www.sarsadigital.com",
    image: "/work/sarsa.webp",
  },
  {
    title: "NovaCart",
    description: "E-commerce storefront in TypeScript with categories, deals and a product grid.",
    href: "https://nova-ecart.vercel.app",
    image: "/work/nova.webp",
  },
  {
    title: "Agentic News Verifier",
    description:
      "Meta PyTorch OpenEnv hackathon environment where an LLM agent must search for evidence before labelling a headline true or false. FastAPI, Docker, Qwen2.5-72B.",
    href: "https://github.com/NIHAL670/Agentic-News-Verifier",
  },
];

export const skills = [
  {
    group: "LLM training and evaluation",
    items: [
      "Rubric design",
      "Rubric-based rating",
      "Code review of model output",
      "Debugging model-generated code",
      "Benchmark task authoring",
      "Automated grader design",
      "Model failure analysis",
      "Difficulty calibration",
    ],
  },
  {
    group: "Programming",
    items: [
      "Python",
      "JavaScript",
      "C++",
      "C",
      "SQL",
      "Data structures and algorithms",
      "Object-oriented programming",
    ],
  },
  {
    group: "Machine learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face Transformers",
      "scikit-learn",
      "XGBoost",
      "Pandas",
      "NumPy",
      "Keras",
    ],
  },
  {
    group: "Engineering",
    items: [
      "FastAPI",
      "Node.js",
      "React",
      "Next.js",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Git",
      "Streamlit",
    ],
  },
];

export const leadership = [
  {
    role: "Campus Ambassador",
    org: "GeeksforGeeks",
    icon: "geeksforgeeks",
    period: "Jan 2026 — Jun 2026",
    detail:
      "Organised and ran HackIndia Beast, a 200+ participant campus hackathon, and managed the judges. Received a letter of recommendation from GeeksforGeeks.",
  },
  {
    role: "Team Lead",
    org: "Smart India Hackathon",
    initials: "SIH",
    detail: "Led a 5-person team, divided the work and coordinated the final submission.",
  },
];

export const achievements = [
  {
    title: "LeetCode",
    icon: "leetcode",
    detail: "Contest rating 1400+ · 390+ problems solved",
    href: null as string | null, // null = card is not clickable
  },
  {
    title: "Codeforces",
    icon: "codeforces",
    detail: "Rating 1400 · 160+ problems solved",
  },
  {
    title: "Infosys Springboard",
    icon: "infosys",
    detail: "ML internship completed with distinction",
  },
];

export const education = {
  school: "Ajay Kumar Garg Engineering College",
  degree: "B.Tech, AI and Machine Learning",
  detail: "CGPA 8.0 / 10 · Data structures, algorithms, OOP",
};

export const nav = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
