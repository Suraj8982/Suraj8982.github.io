// Every fact shown on the site lives here, so updating the CV means editing one file.

export const me = {
  name: 'Suraj Chelani',
  role: 'Senior Software Engineer',
  /** One line under the name on the home page. Keep it to about 50 letters so it fits a phone. */
  intro: 'I build backend systems that stay fast and reliable.',
  topSkills: ['Java', 'Spring Boot', 'Microservices', 'AWS', 'PostgreSQL', 'RabbitMQ', 'Docker', 'React'],
  email: 'surajchelani012@gmail.com',
  linkedin: 'https://linkedin.com/in/surajchelani',
  github: 'https://github.com/Suraj8982',
  whatsapp: `https://wa.me/919755023552?text=${encodeURIComponent('Hi Suraj, I saw your portfolio.')}`,
  cv: '/Suraj_Chelani_CV.pdf',
  /** Date of arrival in Dubai. The site switches from "arriving" to "landed" on this day. */
  arrival: '2027-01-15',
  experience: '4.5+ years',
  notice: '15 days',
  /** A picture in public/. Set to null to show a plane instead. */
  photo: '/suraj-chelani.webp' as string | null,
};

export const leaseLedger = {
  live: 'https://day7qponw62sz.cloudfront.net',
  code: 'https://github.com/Suraj8982/LeaseLedger',
  lockTest:
    'https://github.com/Suraj8982/LeaseLedger/blob/main/backend/src/test/java/com/leaseledger/lease/LeaseConcurrencyTest.java',
};

/** Results shown on the home page, each linking to the page that explains it. */
export const results = [
  { figure: '90%', text: 'better AI sentiment analysis at Bounteous', to: '/flights' },
  { figure: '40%', text: 'faster application at Impetus', to: '/flights' },
  { figure: '94', text: 'automated tests in LeaseLedger', to: '/leaseledger' },
  { figure: 'Certified', text: 'Claude Architect, Foundations', to: '/passport' },
];

// `plain` says what the page is in a recruiter's words. `next` is where the page leads.
export const pages: { path: string; label: string; plain: string; next?: string; invite: string; title: string; description: string }[] = [
  { path: '/', label: 'Departures', plain: 'Home', next: '/flights', invite: '', title: 'Suraj Chelani Portfolio | Senior Software Engineer', description: 'Portfolio of Suraj Chelani, a senior software engineer moving from Indore to Dubai. Java, Spring Boot, microservices and AWS. 15 days’ notice.' },
  { path: '/flights', label: 'Flights', plain: 'Experience', next: '/baggage', invite: 'See where I have worked and what I improved', title: 'Work experience | Suraj Chelani Portfolio', description: 'Work at Bounteous India and Impetus Technologies: microservices, data pipelines and AI features.' },
  { path: '/baggage', label: 'Baggage', plain: 'Skills', next: '/leaseledger', invite: 'See my skills and where I used each one', title: 'Skills | Suraj Chelani Portfolio', description: 'Backend, messaging, cloud, data, AI, monitoring and frontend skills, each with where it was used.' },
  { path: '/passport', label: 'Passport', plain: 'Certifications', next: '/check-in', invite: 'See my certification, degree and awards', title: 'Certification and degree | Suraj Chelani Portfolio', description: 'Claude Certified Architect, Foundations. B.Tech in Information Technology. Awards.' },
  { path: '/leaseledger', label: 'LeaseLedger', plain: 'Project', next: '/control-tower', invite: 'See the rent management app I built for the UAE', title: 'LeaseLedger | Suraj Chelani Portfolio', description: 'Rent management for the UAE, built with Spring Boot, React, PostgreSQL and AWS.' },
  { path: '/control-tower', label: 'Control Tower', plain: 'Live demo', next: '/passport', invite: 'Watch eight people race for one seat', title: 'Control Tower | Suraj Chelani Portfolio', description: 'Eight workers race for one seat. See what a lock prevents, running in your browser.' },
  { path: '/check-in', label: 'Check in', plain: 'Interview', invite: 'Book an interview with me', title: 'Check in for an interview | Suraj Chelani Portfolio', description: 'Ask for an interview in Dubai or by video call, or download the CV.' },
];

export type Skill = 'java' | 'aws' | 'messaging' | 'postgres' | 'react' | 'ai' | 'monitoring';

export type Departure = {
  when: string; destination: string; gate: string; status: string; to: string; good?: boolean; skills: Skill[];
  /** Position on the career path, counting from 0. */
  stop?: number;
};

export const departures: Departure[] = [
  { when: '15 JAN', destination: 'DUBAI, UAE', gate: 'C1', status: 'ARRIVING', to: '/check-in', good: true, skills: [], stop: 3 },
  { when: '2026', destination: 'LEASELEDGER', gate: 'B1', status: 'LIVE', to: '/leaseledger', good: true, skills: ['java', 'aws', 'messaging', 'postgres', 'react'] },
  { when: '2026', destination: 'CLAUDE CERTIFIED', gate: 'P1', status: 'VERIFIED', to: '/passport', good: true, skills: ['ai'] },
  { when: '2025', destination: 'BOUNTEOUS INDIA', gate: 'A2', status: 'IN FLIGHT', to: '/flights', skills: ['java', 'aws', 'messaging', 'postgres', 'ai', 'monitoring'], stop: 2 },
  { when: '2022', destination: 'IMPETUS TECHNOLOGIES', gate: 'A1', status: 'LANDED', to: '/flights', skills: ['java', 'messaging', 'postgres', 'monitoring'], stop: 1 },
  { when: '2022', destination: 'RGPV UNIVERSITY', gate: 'P2', status: 'GRADUATED', to: '/passport', skills: [], stop: 0 },
  { when: 'DEMO', destination: 'CONTROL TOWER', gate: 'T1', status: 'OPEN', to: '/control-tower', good: true, skills: [] },
];

/** The route drawn above the board, oldest first. `stop` in departures points into this list. */
export const careerPath = [
  { year: '2018', name: 'University', role: 'B.Tech in IT', to: '/passport', more: 'See my degree', about: 'Where it started: a B.Tech in Information Technology at RGPV University, Indore.' },
  { year: '2022', name: 'Impetus', role: 'Software Engineer', to: '/flights', more: 'See this job', about: 'I led the effort that found and fixed memory leaks and made the application 40% faster. Promoted early, and Star of the Month seven times.' },
  { year: '2025', name: 'Bounteous', role: 'Senior Software Engineer', to: '/flights', more: 'See this job', about: 'AI summaries were marking angry emails as happy. I fixed the code and the prompt, and sentiment analysis got 90% better.' },
  { year: '2027', name: 'Dubai', role: 'Your team?', to: '/check-in', more: 'Book an interview', about: 'I land on 15 January 2027, ready to meet in person, and can join within 15 days.' },
];

export const skillFilters: { id: Skill; label: string; note: string }[] = [
  { id: 'java', label: 'Java', note: 'Java and Spring Boot run through both jobs and LeaseLedger.' },
  { id: 'aws', label: 'AWS', note: 'LeaseLedger runs on S3, SQS and CloudFront. At Bounteous, data pipelines moved through S3, SQS and RDS.' },
  { id: 'messaging', label: 'Messaging', note: 'SQS with a dead-letter queue in LeaseLedger, SQS pipelines at Bounteous, RabbitMQ at Impetus.' },
  { id: 'postgres', label: 'PostgreSQL', note: 'Used at Bounteous, at Impetus and in LeaseLedger, where row locks stop one unit from being leased twice.' },
  { id: 'react', label: 'React', note: 'LeaseLedger has a full React and TypeScript web app. So does this site.' },
  { id: 'ai', label: 'AI', note: 'Email summaries with output guardrails at Bounteous, backed by the Claude certification.' },
  { id: 'monitoring', label: 'Monitoring', note: 'Datadog, Splunk and Kibana at Bounteous. JProfiler helped make the Impetus application 40% faster.' },
];

export const flights = [
  {
    gate: 'A2', company: 'Bounteous India', role: 'Senior Software Engineer', place: 'Gurugram', dates: 'June 2025 to present', status: 'In flight', active: true,
    results: [] as { figure: string; text: string }[],
    story: {
      title: 'A problem I solved: angry emails marked as happy',
      problem: 'A client’s AI email summaries got the mood wrong. Negative emails were being marked as positive.',
      action: 'I traced how our code and the language model worked together, then improved both the code and the prompt.',
      figure: '90%', result: 'better sentiment analysis. The client tested about 200 emails, and a month of live use brought no wrong-sentiment bugs.',
      also: 'I also resolved customer issues across services written in several languages, using AI tools to understand unfamiliar code quickly.',
    },
    projects: [
      { name: 'Revenue intelligence and sales forecasting', dates: 'June 2026 to present', skills: ['Spring Boot', 'PostgreSQL', 'LLM guardrails', 'Splunk', 'LaunchDarkly'],
        points: ['Built microservices and data pipelines for real-time revenue analytics.', 'Added guardrails that cut ungrounded AI answers in production.', 'Set up central logging and tracing with Splunk Cloud and Kibana.', 'Released features gradually with LaunchDarkly flags.'] },
      { name: 'Conversational AI and lead engagement', dates: 'June 2025 to May 2026', skills: ['Spring Boot', 'PostgreSQL', 'Airflow', 'S3, SQS, RDS', 'Datadog'],
        points: ['Built the core services for lead routing and real-time messaging.', 'Replaced manual data loading with daily Airflow pipelines.', 'Built Retool dashboards for internal support teams.', 'Used Datadog to flag slow services before client releases.'] },
    ],
  },
  {
    gate: 'A1', company: 'Impetus Technologies', role: 'Software Engineer', place: 'Indore', dates: 'May 2022 to May 2025', status: 'Landed', active: false, story: null,
    results: [
      { figure: '40%', text: 'faster application, after leading the team effort that found and fixed memory leaks' },
      { figure: '85%', text: 'unit test coverage, enforced in CircleCI' },
    ],
    projects: [
      { name: 'Data visualization and no-code analytics', dates: 'September 2022 to May 2025', skills: ['Java', 'PostgreSQL', 'RabbitMQ', 'JProfiler', 'CircleCI'],
        points: ['Connected Spring Boot services with RabbitMQ messaging.', 'Redesigned database joins around batch processing for large data volumes.', 'Implemented complex analytical formulas for accurate, fast results.'] },
    ],
  },
];

/** Made-up emails for the demo on the Flights page. `before` is the mood the faulty version would give. */
export const moods = [
  { text: 'The report is wrong again. This is the third time.', before: 'Positive', after: 'Negative' },
  { text: 'Thanks, the new dashboard is exactly what we needed.', before: 'Positive', after: 'Positive' },
  { text: 'Great, another outage in our busiest hour.', before: 'Positive', after: 'Negative' },
];

export const bags = [
  { name: 'Backend', color: '#d3ab78', ink: '#1c2836', items: ['Java 8 and 17', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Microservices'],
    proof: [['Bounteous', 'Core services for lead routing and real-time messaging.'], ['Impetus', 'Led the team effort that made the application 40% faster.'], ['LeaseLedger', 'Eight simultaneous requests for one unit, and only one succeeds.']] },
  { name: 'Messaging', color: '#a5543d', ink: '#fff', items: ['RabbitMQ', 'Amazon SQS', 'Transactional outbox', 'Dead-letter queue'],
    proof: [['Impetus', 'RabbitMQ producers and consumers between services.'], ['LeaseLedger', 'Emails survive a queue or mail outage and are not sent twice.']] },
  { name: 'Cloud', color: '#3f6a9a', ink: '#fff', items: ['AWS S3, SQS, RDS', 'CloudFront', 'Docker', 'GitHub Actions', 'CircleCI'],
    proof: [['LeaseLedger', 'Tests run on every push, then it deploys with no AWS keys stored in GitHub.'], ['Bounteous', 'Automated deployment checks in CircleCI.']] },
  { name: 'Data', color: '#3a7762', ink: '#fff', items: ['PostgreSQL', 'SQL', 'Apache Airflow', 'Batch processing'],
    proof: [['Bounteous', 'Worked with PostgreSQL. Daily Airflow pipelines replaced manual data loading.'], ['Impetus', 'Worked with PostgreSQL. Joins redesigned around batches for large data volumes.'], ['LeaseLedger', 'PostgreSQL row locks protect every lease.']] },
  { name: 'AI', color: '#6b5b98', ink: '#fff', items: ['Prompt design', 'Output guardrails', 'Sentiment analysis', 'Claude Code'],
    proof: [['Bounteous', 'Email summaries, with checks that cut ungrounded answers.'], ['Certification', 'Claude Certified Architect, Foundations.']] },
  { name: 'Monitoring', color: '#5a6673', ink: '#fff', items: ['Datadog', 'Splunk Cloud', 'Kibana', 'JProfiler'],
    proof: [['Bounteous', 'Central logs and tracing, so teams find causes faster.'], ['Impetus', 'JProfiler used to track down memory leaks.']] },
  { name: 'Frontend', color: '#96506c', ink: '#fff', items: ['React', 'TypeScript', 'JavaScript', 'HTML and CSS'],
    proof: [['LeaseLedger', 'A manager dashboard and a tenant portal.'], ['This site', 'React and TypeScript, with every page readable before scripts load.']] },
];

export const alsoWorkedWith = ['MongoDB', 'DynamoDB', 'MySQL', 'Oracle Database', 'Databricks', 'Amazon SNS', 'Saga pattern', 'Python'];

export const certification = {
  issuer: 'Anthropic', name: 'Claude Certified Architect', level: 'Foundations', issued: 'August 2026', expires: 'August 2027',
  covers: 'Covers designing and building production applications with Claude Code, the Claude Agent SDK, the Claude API and MCP.',
  verify: 'https://www.credly.com/badges/73b677fb-c068-4eb5-aa21-a2fc814b1909',
};
