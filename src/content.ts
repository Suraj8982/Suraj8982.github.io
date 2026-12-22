// Every fact shown on the site lives here, so updating the CV means editing one file.

export const me = {
  name: 'Suraj Chelani',
  role: 'Senior Software Engineer',
  email: 'surajchelani012@gmail.com',
  linkedin: 'https://linkedin.com/in/surajchelani',
  github: 'https://github.com/Suraj8982',
  cv: '/Suraj_Chelani_CV.pdf',
  /** Date of arrival in Dubai. The site switches from "arriving" to "landed" on this day. */
  arrival: '2027-01-15',
  experience: '4.5+ years',
  notice: '30 days',
  /** A picture in public/. Set to null to show a plane instead. */
  photo: '/suraj-chelani.webp' as string | null,
};

export const leaseLedger = {
  live: 'https://day7qponw62sz.cloudfront.net',
  code: 'https://github.com/Suraj8982/LeaseLedger',
  lockTest:
    'https://github.com/Suraj8982/LeaseLedger/blob/main/backend/src/test/java/com/leaseledger/lease/LeaseConcurrencyTest.java',
};

export const pages = [
  { path: '/', label: 'Departures', title: 'Suraj Chelani, Senior Software Engineer', description: 'Senior software engineer moving from Indore to Dubai. Java, Spring Boot, microservices and AWS. 30 days’ notice.' },
  { path: '/flights', label: 'Flights', title: 'Work experience, Suraj Chelani', description: 'Work at Bounteous India and Impetus Technologies: microservices, data pipelines and AI features.' },
  { path: '/baggage', label: 'Baggage', title: 'Skills, Suraj Chelani', description: 'Backend, messaging, cloud, data, AI, monitoring and frontend skills, each with where it was used.' },
  { path: '/passport', label: 'Passport', title: 'Certification and degree, Suraj Chelani', description: 'Claude Certified Architect, Foundations. B.Tech in Information Technology. Awards.' },
  { path: '/leaseledger', label: 'LeaseLedger', title: 'LeaseLedger, a project by Suraj Chelani', description: 'Rent management for the UAE, built with Spring Boot, React, PostgreSQL and AWS.' },
  { path: '/control-tower', label: 'Control Tower', title: 'Control Tower, Suraj Chelani', description: 'Eight workers race for one seat. See what a lock prevents, running in your browser.' },
  { path: '/check-in', label: 'Check in', title: 'Check in for an interview, Suraj Chelani', description: 'Ask for an interview in Dubai or by video call, or download the CV.' },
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
  { year: '2018', name: 'University', role: 'B.Tech in IT' },
  { year: '2022', name: 'Impetus', role: 'Software Engineer' },
  { year: '2025', name: 'Bounteous', role: 'Senior Software Engineer' },
  { year: '2027', name: 'Dubai', role: 'Your team?' },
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
    projects: [
      { name: 'Revenue intelligence and sales forecasting', dates: 'June 2026 to present', skills: ['Spring Boot', 'PostgreSQL', 'LLM guardrails', 'Splunk', 'LaunchDarkly'],
        points: ['Built microservices and data pipelines for real-time revenue analytics.', 'Added guardrails that cut ungrounded AI answers in production.', 'Set up central logging and tracing with Splunk Cloud and Kibana.', 'Released features gradually with LaunchDarkly flags.'] },
      { name: 'Conversational AI and lead engagement', dates: 'June 2025 to May 2026', skills: ['Spring Boot', 'PostgreSQL', 'Airflow', 'S3, SQS, RDS', 'Datadog'],
        points: ['Built the core services for lead routing and real-time messaging.', 'Replaced manual data loading with daily Airflow pipelines.', 'Built Retool dashboards for internal support teams.', 'Used Datadog to flag slow services before client releases.'] },
    ],
  },
  {
    gate: 'A1', company: 'Impetus Technologies', role: 'Software Engineer', place: 'Indore', dates: 'May 2022 to May 2025', status: 'Landed', active: false,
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
