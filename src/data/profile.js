export const profile = {
  name: 'Aryan Dewangan',
  location: 'Raipur, Chhattisgarh, India',
  email: 'aryandewangan881@gmail.com',
  github: 'https://github.com/aryandewangan881-bit',
  githubRepos: 'https://github.com/aryandewangan881-bit?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/aryan-dewangan-b3ba7735a',
  resumeUrl: `${import.meta.env.BASE_URL}Aryan_Dewangan_Resume.pdf`,
  statusLine: 'Finishing PGCP-AC at C-DAC Hyderabad · Open to full-time Software Developer roles (remote or relocation).',
  introLead:
    "I'm a software developer based in Raipur who likes building dependable backend services, clean web interfaces, and practical AI tools.",
  introSub:
    'Most of my work revolves around Java, Spring Boot, React.js, Python (FastAPI), and relational databases—focusing on code that stays readable and easy to maintain.',
  facts: [
    { label: 'Based in', value: 'Raipur, CG, India' },
    { label: 'Studying', value: 'PGCP-AC, C-DAC Hyderabad' },
    { label: 'Main stack', value: 'Java, Spring Boot, React, Python' },
    { label: 'Languages', value: 'English, Hindi' },
  ],
  aboutParagraphs: [
    'I graduated with a B.Tech in Computer Science & Artificial Intelligence from Shree Shankaracharya Technical Campus (CGPA 7.4) and am currently completing the Post Graduate Certificate in Advanced Computing (PGCP-AC) at C-DAC Hyderabad.',
    'I enjoy the backend side of things the most—designing REST APIs, wiring up JWT authentication, splitting systems into clear microservices, and making sure databases and caches behave properly under real workloads. On the frontend, I build responsive interfaces with React, HTML, CSS, and JavaScript.',
    'Away from the editor, I play competitive chess and stay consistent with fitness. Both have taught me patience, careful calculation, and staying calm when a tough bug refuses to show itself.',
  ],
  coreTopics: [
    'Object-Oriented Programming (OOP)',
    'Data Structures & Algorithms (DSA)',
    'System Architecture',
    'Microservices',
    'RESTful API Design',
  ],
}

export const skillRows = [
  { group: 'Languages', items: 'Java, C++, Python, JavaScript' },
  { group: 'Frontend', items: 'React.js, HTML5, CSS3, Vite, Tailwind CSS' },
  { group: 'Backend', items: 'Spring Boot, Spring Security, Spring Cloud Gateway, Eureka, Node.js, FastAPI' },
  { group: 'Databases & AI', items: 'MySQL, PostgreSQL, MongoDB, Qdrant, Redis, InsightFace, ONNX Runtime' },
  { group: 'APIs & Auth', items: 'RESTful APIs, Microservices, JWT Authentication, Swagger / OpenAPI' },
  { group: 'Tools', items: 'Docker, Docker Compose, Git & GitHub, VS Code, Eclipse IDE, Postman, Figma' },
]

export const projects = [
  {
    index: '01',
    id: 'smart-attendance',
    title: 'Smart Attendance Management System (FaceTrack)',
    year: '2026',
    period: 'July 2026',
    kind: 'Full-Stack & AI',
    summary:
      'A microservices-based attendance app that replaces manual roll calls with real-time face recognition.',
    details: [
      'Built a dedicated FastAPI AI service using InsightFace and ONNX Runtime to extract facial embeddings and match students quickly.',
      'Stored embeddings in Qdrant for fast vector lookup, paired with relational storage (MySQL / PostgreSQL) for attendance logs and Redis for caching.',
      'Split the Java backend into Spring Boot services—API Gateway, Eureka service registry, auth, student, and attendance—secured with Spring Security and JWT.',
      'Created a responsive React.js + Vite + Tailwind CSS dashboard for marking and reviewing attendance analytics.',
    ],
    services: [
      'api-gateway',
      'service-registry',
      'auth-service',
      'student-service',
      'attendance-service',
      'ai-service',
    ],
    stack: ['React.js', 'Spring Boot', 'FastAPI', 'Python', 'Qdrant', 'Redis', 'MySQL / PostgreSQL', 'Docker', 'JWT'],
    githubUrl: 'https://github.com/aryandewangan881-bit/smart-attendance-system',
    note: 'Source on GitHub',
  },
  {
    index: '02',
    id: 'skypulse-weather',
    title: 'SkyPulse — Live Weather Forecasting Platform',
    year: '2026',
    period: '2026',
    kind: 'Full-Stack & AI',
    summary:
      'A full-stack weather platform built with Java, Spring Boot, PostgreSQL, and React.js with live forecasts, AQI, hourly charts, and saved cities.',
    details: [
      'Built a Spring Boot REST API integrating Open-Meteo Forecast, Geocoding, and Air Quality APIs with typed Java record DTOs, global error handling, and a 10-minute TTL cache.',
      'Persisted favorite cities (with coordinate deduplication) and recent search history in PostgreSQL using Spring Data JPA, plus an optional H2 profile for quick demos.',
      'Designed a responsive React + Vite + Recharts UI featuring city autocomplete, GPS location lookup, °C/°F & dark/light toggles, sunrise/sunset arc, 24h interactive charts, and 7-day range bars.',
      'Exposed full atmospheric metrics including humidity, dew point (Magnus formula), wind gusts & direction, pressure, visibility, UV index, precipitation, cloud cover, and PM2.5/PM10/O₃ AQI.',
    ],
    stack: ['Java 21+', 'Spring Boot', 'PostgreSQL', 'Spring Data JPA', 'React.js', 'Vite', 'Recharts', 'Open-Meteo API'],
    githubUrl: 'https://github.com/aryandewangan881-bit/weather-forecast-app',
    liveUrl: 'https://aryandewangan881-bit.github.io/weather-forecast-app/',
    note: 'Live on GitHub Pages',
  },
  {
    index: '03',
    id: 'steam-sentiment-analyzer',
    title: 'Steam Game Review Sentiment Analyzer',
    year: '2025',
    period: '2024 – 2025',
    kind: 'Full-Stack & AI',
    summary:
      'A Python & Streamlit app that scrapes Steam player reviews, scores sentiment with NLTK VADER, and visualizes trends in an interactive Plotly dashboard.',
    details: [
      'Fetches live English reviews from Steam’s public AppReviews JSON API using requests with App ID extraction and live subprocess log streaming.',
      'Runs NLTK stopword removal and VADER compound polarity scoring to classify reviews as Positive, Neutral, or Negative.',
      'Stores deduplicated data in both per-game SQLite tables (reviews.db) and a merged CSV log (1,308 sample reviews), plus generates WordCloud visuals.',
      'Built a 5-chart Plotly dashboard covering sentiment over time, recommendation counts, sentiment share, playtime vs. sentiment, and review length vs. sentiment.',
    ],
    stack: ['Python', 'Streamlit', 'NLTK (VADER)', 'Plotly', 'SQLite', 'Pandas', 'WordCloud', 'Steam API'],
    githubUrl: 'https://github.com/aryandewangan881-bit/steam-sentiment-analyzer',
    note: 'Source on GitHub',
  },
  {
    index: '04',
    id: 'medconnect',
    title: 'MedConnect Backend API',
    year: '2026',
    period: '2026',
    kind: 'Backend',
    summary:
      'A REST API built with Java 17 and Spring Boot featuring stateless JWT security, PostgreSQL persistence, and OpenAPI docs.',
    details: [
      'Structured around Spring Boot, Spring Data JPA, and PostgreSQL with request validation on incoming payloads.',
      'Configured Spring Security with stateless JWT authentication and authorization using jjwt.',
      'Added Swagger / OpenAPI UI via Springdoc so endpoints can be inspected and tested straight from the browser.',
      'Includes Maven wrapper setup and test starters for data and security layers.',
    ],
    stack: ['Java 17', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'JWT', 'PostgreSQL', 'Swagger / OpenAPI'],
    githubUrl: 'https://github.com/aryandewangan881-bit/medconnect',
    note: 'Source on GitHub',
  },
  {
    index: '05',
    id: 'budget-estimator',
    title: 'Budget Estimator Web App',
    year: '2023',
    period: 'Jan – May 2023',
    kind: 'Frontend',
    summary:
      'A responsive personal finance tracker for logging income, categorizing expenses, and setting savings targets.',
    details: [
      'Built from scratch with vanilla HTML, CSS, and JavaScript to run smoothly on both desktop and mobile screens.',
      'Added dynamic charts for live balance and spending breakdowns to make monthly budgets easier to read.',
      'Saw a 20% jump in engagement and 90% positive user satisfaction during testing and feedback.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Data Visualization'],
    githubUrl: '',
    note: 'Academic project',
  },
  {
    index: '06',
    id: 'flappy-bird-pygame',
    title: 'Flappy Bird (Pygame)',
    year: '2026',
    period: '2026',
    kind: 'Python / Game',
    summary:
      'A clean OOP remake of Flappy Bird in Python & Pygame with delta-time physics, pixel font UI, sound effects, and local high scores.',
    details: [
      'Separated game loop, bird physics, and pipe spawning into three small modules (game.py, bird.py, pipe.py).',
      'Fixed frame-rate-dependent jump physics using clamped delta-time integration and added tilt rotation for smoother flight.',
      'Wired up sound effects (with safe fallback when audio is unavailable), ready/game-over screens, instant restarts, and persistent high scores.',
    ],
    stack: ['Python', 'Pygame', 'OOP', 'Delta-Time Physics'],
    githubUrl: 'https://github.com/aryandewangan881-bit/flappy-bird-pygame',
    note: 'Source on GitHub',
  },
]

export const education = [
  {
    period: 'Feb 2026 – Aug 2026',
    degree: 'Post Graduate Certificate in Advanced Computing (PGCP-AC)',
    school: 'C-DAC Hyderabad',
    grade: 'In progress',
    note: 'Focused on Java backend development, web technologies, databases, data structures, and system design.',
  },
  {
    period: 'Nov 2021 – Jun 2025',
    degree: 'B.Tech in Computer Science & Artificial Intelligence',
    school: 'Shree Shankaracharya Technical Campus',
    grade: 'CGPA 7.4',
    note: 'Studied DSA, OOP, Operating Systems, DBMS, Computer Networks, and core AI subjects.',
  },
  {
    period: 'Jun 2020 – Mar 2021',
    degree: 'Higher Secondary (Class XII)',
    school: 'Maa Banjari Gurukul Vidyalaya',
    grade: '85%',
    note: 'Mathematics, Physics, and Computer Science.',
  },
]
