export const PROFILE = {
  fullName: 'Prabhakaran Mathiyalagan',
  brandWordmark: 'Prabhakaran Mathiyalagan',
  titleLine: 'Full-Stack Software Engineer | Backend Engineer | Web3 & Blockchain Specialist',
  experienceSummary: 'Approximately 6 years of experience',
  linkedinUrl: 'https://www.linkedin.com/in/prabhakaran-mathiyalagan25/',
  heroHeading: 'Engineering Scalable Applications. Building Products That Matter.',
  heroLeadPrimary:
    "I'm a Full-Stack Software Engineer with approximately 6 years of experience building software applications, backend systems, enterprise solutions, and blockchain-powered products.",
  heroLeadSecondary:
    'My work spans React and Next.js frontend engineering, Node.js, NestJS, and Express.js backend APIs, MongoDB, PostgreSQL, MySQL, and Redis data systems, cloud integration, and multi-chain smart contract development.',
  expertiseAreas: [
    {
      index: '01',
      title: 'Full-Stack & Application Engineering',
      description:
        'Delivering end-to-end web products using React, Next.js, TypeScript, Redux Toolkit, and Tailwind CSS backed by real-time dashboards and seamless Web3 integrations.',
    },
    {
      index: '02',
      title: 'Backend & System Architecture',
      description:
        'Designing scalable Node.js, NestJS, and Express.js REST and GraphQL APIs, MongoDB, PostgreSQL, MySQL, and Redis architectures, AWS integrations, and structured observability.',
    },
    {
      index: '03',
      title: 'Web3 & Blockchain Engineering',
      description:
        'Developing and auditing Solidity, Rust, and PyTeal smart contracts across Ethereum, Polygon, Solana, BNB Chain, Avalanche, and Algorand for RWA, DeFi, NFT, and CBDC platforms.',
    },
  ],
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Technical Skills', href: '#skills', id: 'skills' },
] as const;

export const ABOUT_CONTENT = {
  heading: 'About Me',
  paragraphs: [
    'I am a software engineer with approximately 6 years of experience in developing and delivering software solutions across multiple domains.',
    'My experience includes building full-stack web applications with React, Next.js, TypeScript, and Redux, developing REST and GraphQL APIs with Node.js, NestJS, and Express.js, designing MongoDB, PostgreSQL, MySQL, and Redis data architectures, integrating AWS services, and implementing multi-chain blockchain applications.',
    'Throughout my career, I have worked on real-world asset tokenization, enterprise digital records, decentralized finance platforms, NFT solutions, digital currency (CBDC) systems, and real-time on-chain monitoring and analytics tools.',
    'I have also taken technical leadership responsibilities, including architecture planning, developer coordination, code and smart contract reviews, technical research, and mentoring junior engineers across MERN stack and blockchain fundamentals.',
    'My focus is on building reliable, maintainable, scalable, and business-oriented software solutions.',
  ],
  highlights: [
    'Full-Stack Application Development',
    'Backend Engineering',
    'API Development & Integration',
    'Database Design',
    'Cloud Integration',
    'Blockchain & Web3',
    'Smart Contract Engineering',
    'Technical Leadership',
  ],
};

export interface ExperienceRole {
  id: string;
  title: string;
  employmentType: string;
  period: string;
  responsibilities: string[];
}

export interface ExperienceCompany {
  id: string;
  company: string;
  monogram: string;
  isCurrent: boolean;
  overallPeriod: string;
  employmentType: string;
  location: string;
  domainSummary: string;
  roles: ExperienceRole[];
}

export const EXPERIENCE_COMPANIES: ExperienceCompany[] = [
  {
    id: 'calibraint',
    company: 'Calibraint',
    monogram: 'CB',
    isCurrent: true,
    overallPeriod: 'November 2024 – Present',
    employmentType: 'Full-time',
    location: 'Chennai · Enterprise Software & Blockchain Engineering',
    domainSummary: 'React, NestJS, MongoDB, Solidity, Rust & Real-Time Web3 Systems',
    roles: [
      {
        id: 'calibraint-sde2',
        title: 'Software Development Engineer II',
        employmentType: 'Full-time',
        period: 'November 2024 – Present',
        responsibilities: [
          'Developing and managing full-stack software applications with React, NestJS, MongoDB, and blockchain-based solutions.',
          'Designing and implementing backend services, REST APIs, and real-time on-chain event listeners synchronized with MongoDB.',
          'Writing and deploying Solidity smart contracts on Polygon alongside real-time Rust and Solana SDK liquidity pool detection systems.',
          'Integrating compliance, analytics, and cloud services including Chainalysis API, Amazon S3, SendGrid, Google Analytics, and Mixpanel.',
          'Implementing observability and alerting pipelines using Redis, Kafka, Prometheus, Grafana, and Telegram APIs.',
          'Contributing to technical architecture, security audits, performance optimization, and engineering decisions.',
          'Managing and contributing to full-stack and blockchain development activities across projects.',
        ],
      },
    ],
  },
  {
    id: 'boson-labs',
    company: 'Boson Labs',
    monogram: 'BL',
    isCurrent: false,
    overallPeriod: 'October 2020 – November 2024',
    employmentType: 'Full-time',
    location: 'Full-Stack, Backend API & Multi-Chain Engineering',
    domainSummary: 'Technical Leadership, React/Node.js APIs, AWS & Multi-Chain Systems',
    roles: [
      {
        id: 'boson-tech-lead',
        title: 'Technical Lead',
        employmentType: 'Full-time',
        period: 'July 2022 – November 2024',
        responsibilities: [
          'Led key projects, overseeing technical and organizational aspects across full-stack and Web3 deliverables.',
          'Managed development activities and coordinated distributed Solidity and full-stack developers.',
          'Led frontend and API services development using React, Redux, Node.js, Express.js, MongoDB, PostgreSQL, Redis, and AWS integration.',
          'Designed technical architecture, JWT/RBAC security models, structured Winston logging, and solution approaches.',
          'Conducted technical research and prepared architecture diagrams, whitepapers, and technical proposals.',
          'Collaborated with the Technical Director on Solidity smart contract reviews, security audits, and performance optimization.',
          'Mentored junior developers in MERN stack, Solidity, EVM, and blockchain fundamentals.',
        ],
      },
      {
        id: 'boson-senior-dev',
        title: 'Senior Blockchain Developer',
        employmentType: 'Full-time',
        period: 'October 2021 – July 2022',
        responsibilities: [
          'Developed lending, borrowing, yield farming, CBDC, and NFT minting smart contracts across multiple blockchains.',
          'Worked with Ethereum, Algorand (PyTeal), BNB Chain, Polygon, and Avalanche.',
          'Built real-time transaction monitoring backends in Node.js, Express.js, MongoDB, and Redis using blockchain event listeners.',
          'Implemented blockchain business logic, OpenZeppelin security patterns, and Web3.js / Ethers.js transaction workflows.',
          'Contributed to React & Redux decentralized application development and IPFS integrations.',
        ],
      },
      {
        id: 'boson-dev',
        title: 'Blockchain Developer',
        employmentType: 'Full-time',
        period: 'October 2020 – October 2021',
        responsibilities: [
          'Implemented key DeFi features and developed smart contracts on Ethereum and Binance networks using Solidity, Hardhat, and Truffle.',
          'Utilized MongoDB, PostgreSQL, Redis, and Firebase for real-time data handling and caching.',
          'Managed version control, branching strategies, pull request reviews, and collaborative development using GitHub and GitLab.',
          'Worked on smart contract implementation, unit testing, WebSockets tracking, and debugging.',
        ],
      },
    ],
  },
];

export type ProjectDomainFilter = 'All' | 'FinTech' | 'Enterprise' | 'Web3 & DeFi';

export interface ProjectArchitectureNode {
  layer: string;
  component: string;
  detail: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  shortTitle: string;
  category: string;
  filterGroups: ProjectDomainFilter[];
  thumbnail: string;
  accentTint: string;
  shortDescription: string;
  overview: string;
  businessProblem: string;
  productObjectives: string[];
  myRoleTitle: string;
  myContributions: string[];
  platformScopeNote: string;
  keyFeatures: string[];
  frontendLayer: string;
  backendArchitecture: string;
  apiIntegrations: string;
  databaseArchitecture: string;
  blockchainIntegration: string;
  cloudInfrastructure: string;
  techStack: string[];
  challengesAndSolutions: ProjectChallenge[];
  architectureFlow: ProjectArchitectureNode[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rwa-tokenization',
    index: '01',
    name: 'Real World Asset Tokenization Platform',
    shortTitle: 'Real World Asset Tokenization Platform',
    category: 'FinTech · Full-Stack Development · Blockchain · RWA',
    filterGroups: ['FinTech', 'Enterprise', 'Web3 & DeFi'],
    thumbnail: '/src/assets/images/project_rareagora_rwa_1796637711286.jpg',
    accentTint: '#D6B27A',
    shortDescription:
      'A full-stack real-world asset tokenization platform built with React, NestJS, MongoDB, and Solidity on Polygon for compliant digital representation and fractional ownership.',
    overview:
      'A real-world asset (RWA) tokenization platform built to bridge high-value physical assets with compliant digital ownership. The platform pairs a performance- and SEO-optimized React frontend with modular NestJS backend services, real-time MongoDB synchronization, Chainalysis AML compliance monitoring, Amazon S3 secure document handling, and Solidity smart contracts deployed on Polygon.',
    businessProblem:
      'Premium physical assets traditionally suffer from high entry thresholds, illiquid secondary ownership transfers, fragmented custody records, and manual AML/compliance verification. Bringing these assets onto digital rails requires real-time risk screening, enforceable transfer controls, and seamless full-stack synchronization between off-chain portfolios and on-chain token state.',
    productObjectives: [
      'Deliver a smooth, SEO- and performance-optimized React user experience for asset discovery and portfolio management.',
      'Build modular NestJS backend services handling authentication, asset management, portfolio analytics, and real-time chain indexing.',
      'Enforce wallet risk scoring and AML compliance monitoring via third-party compliance APIs.',
      'Deploy scalable, low-cost Solidity tokenization contracts on Polygon with secure S3 document workflows.',
    ],
    myRoleTitle: 'Full-Stack Developer / Senior Blockchain Developer',
    myContributions: [
      'Designed and developed the React frontend UI optimized for performance and SEO.',
      'Built NestJS backend services for authentication, asset management, and portfolio analytics.',
      'Wrote and deployed Solidity smart contracts (including ERC-3643 and OpenZeppelin patterns) on Polygon for scalable, low-cost asset tokenization.',
      'Implemented on-chain event listeners to synchronize blockchain state with MongoDB in real time and optimized MongoDB with indexing and aggregation pipelines.',
      'Integrated Chainalysis API for wallet and transaction risk scoring, real-time monitoring, and AML compliance reporting.',
      'Integrated Amazon S3 for secure file uploads with signed URLs and lifecycle policies, along with SendGrid notifications, Google Analytics, and Mixpanel.',
      'Performed internal audits for security, performance, and regulatory compliance.',
    ],
    platformScopeNote:
      'My contributions spanned full-stack engineering across the React UI, NestJS backend APIs, MongoDB indexing and event synchronization, Polygon Solidity smart contracts, Chainalysis compliance integration, and Amazon S3 storage workflows.',
    keyFeatures: [
      'Performance- and SEO-optimized React application for tokenized asset browsing and portfolio tracking.',
      'NestJS backend managing user authentication, asset lifecycle operations, and analytics.',
      'Real-time blockchain event listeners synchronizing Polygon contract events into MongoDB.',
      'Chainalysis API integration for automated wallet/transaction risk scoring and AML compliance reporting.',
      'Secure Amazon S3 file uploads using signed URLs and lifecycle policies, paired with SendGrid, Google Analytics, and Mixpanel.',
    ],
    frontendLayer:
      'React frontend application engineered for responsive performance, SEO optimization, asset onboarding flows, portfolio views, and smooth interaction with NestJS REST APIs and Polygon transactions.',
    backendArchitecture:
      'Modular NestJS TypeScript backend handling authentication, asset management, portfolio analytics, compliance orchestration, and real-time blockchain event listeners.',
    apiIntegrations:
      'NestJS REST APIs integrated with Chainalysis API for wallet risk scoring and AML reporting, SendGrid for transactional messaging, Google Analytics and Mixpanel for behavioral tracking, and Polygon RPC providers.',
    databaseArchitecture:
      'MongoDB document database synchronized in real time via on-chain event listeners and tuned with custom indexes and aggregation pipelines for fast portfolio and asset queries.',
    blockchainIntegration:
      'Solidity smart contracts leveraging OpenZeppelin and ERC-3643 compliance patterns deployed on Polygon for low-cost asset tokenization, verified with internal security and performance audits.',
    cloudInfrastructure:
      'Amazon S3 configured with signed URLs and lifecycle policies for secure asset document uploads, paired with managed MongoDB and scalable NestJS service hosting.',
    techStack: [
      'React',
      'NestJS',
      'MongoDB',
      'Solidity',
      'Polygon',
      'OpenZeppelin',
      'Chainalysis API',
      'Amazon S3',
      'SendGrid',
      'Google Analytics',
      'Mixpanel',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Keeping off-chain portfolio analytics and MongoDB records strictly synchronized with live Polygon tokenization events.',
        solution:
          'Implemented resilient on-chain event listeners in NestJS that ingest contract events into MongoDB in real time, backed by targeted indexing and aggregation pipelines.',
      },
      {
        challenge: 'Meeting regulatory AML screening and secure document custody standards without degrading user experience.',
        solution:
          'Integrated Chainalysis API for real-time wallet and transaction risk scoring alongside Amazon S3 signed URLs and lifecycle policies for secure document handling.',
      },
    ],
    architectureFlow: [
      {
        layer: 'Frontend Layer',
        component: 'React Web Application',
        detail: 'Performance- and SEO-optimized UI for asset discovery, onboarding, and portfolio views.',
      },
      {
        layer: 'Backend Services',
        component: 'NestJS API & Event Listeners',
        detail: 'Authentication, asset management, Chainalysis AML checks, SendGrid, and analytics.',
      },
      {
        layer: 'Data & Cloud Storage',
        component: 'MongoDB + Amazon S3',
        detail: 'Indexed MongoDB aggregation pipelines with real-time chain sync and S3 signed URLs.',
      },
      {
        layer: 'Blockchain Layer',
        component: 'Solidity Contracts on Polygon',
        detail: 'Low-cost compliant RWA tokenization contracts audited for security and performance.',
      },
    ],
  },
  {
    id: 'sigma',
    index: '02',
    name: 'Sigma – Life Sciences Digital Records Platform',
    shortTitle: 'Sigma',
    category: 'Enterprise Application · Digital Assets · Blockchain',
    filterGroups: ['Enterprise', 'Web3 & DeFi'],
    thumbnail: '/src/assets/images/project_sigma_lifesciences_1796637712066.jpg',
    accentTint: '#5EEAD4',
    shortDescription:
      'An enterprise full-stack platform built with React, Redux, Node.js, MongoDB, AWS, IPFS, and ERC-721 smart contracts to manage verifiable life-science digital records.',
    overview:
      'Sigma is an enterprise digital records platform built for life sciences data management. It combines a modular React and Redux web interface, JWT and RBAC-protected Node.js REST APIs hosted on AWS, MongoDB storage, Winston structured logging, IPFS storage, and ERC-721 Solidity smart contracts across EVM-based chains.',
    businessProblem:
      'Life sciences organizations manage sensitive digital records that require tamper-evident provenance, strict role-based access control, and verifiable asset ownership across teams without exposing confidential record contents publicly.',
    productObjectives: [
      'Architect an end-to-end digital records system pairing role-based enterprise access control with ERC-721 asset representation.',
      'Deliver a modular React and Redux frontend integrated directly with Web3 functions and backend REST services.',
      'Build scalable Node.js REST APIs and AWS-hosted API services for seamless microservice communication.',
      'Provide auditable observability using Winston structured logging and reliable notifications via SendGrid.',
    ],
    myRoleTitle: 'Full-Stack Developer / Senior Blockchain Developer',
    myContributions: [
      'Designed the overall architectural flow of the platform concept.',
      'Developed a modular React.js frontend using Redux for state management, dynamic rendering, and Web3 blockchain interactions.',
      'Implemented JWT-based authentication and role-based access control (RBAC) to harden system security.',
      'Developed RESTful APIs in Node.js to communicate with the blockchain layer and built an AWS-hosted API service for microservice communication.',
      'Gathered requirements and designed the MongoDB database schema to meet enterprise record workflows.',
      'Created ERC-721 Solidity smart contracts on Ethereum / EVM-based chains with IPFS integration to store record properties.',
      'Integrated Winston structured logging and SendGrid to monitor system performance, API calls, and security events.',
    ],
    platformScopeNote:
      'My role covered architecture design, React & Redux frontend engineering, Web3 client integration, Node.js & AWS API development, JWT/RBAC security, MongoDB schema design, Winston logging, and ERC-721 Solidity smart contracts.',
    keyFeatures: [
      'Modular React.js + Redux web portal with integrated Web3 contract interaction workflows.',
      'JWT authentication and role-based access control (RBAC) enforcing enterprise record permissions.',
      'ERC-721 smart contracts paired with IPFS for verifiable digital record properties across EVM chains.',
      'Node.js RESTful APIs, AWS-hosted microservice communication, MongoDB persistence, Winston logging, and SendGrid notifications.',
    ],
    frontendLayer:
      'Modular React.js application powered by Redux for centralized state management, dynamic UI rendering, role-aware views, and direct Web3 functions for blockchain interaction.',
    backendArchitecture:
      'Node.js RESTful API backend implementing JWT authentication, RBAC authorization, blockchain communication endpoints, Winston structured logging, and microservice coordination.',
    apiIntegrations:
      'RESTful Node.js endpoints paired with an AWS-hosted API service for microservice communication, SendGrid email delivery, IPFS storage gateways, and EVM JSON-RPC nodes.',
    databaseArchitecture:
      'MongoDB database designed from gathered domain requirements to store organizational records, access policies, metadata references, and off-chain audit details.',
    blockchainIntegration:
      'Solidity ERC-721 smart contracts deployed across Ethereum and EVM-based chains storing verifiable digital record properties alongside IPFS decentralized storage.',
    cloudInfrastructure:
      'AWS-hosted API service orchestrating secure communication across microservices, complemented by Winston observability logs and IPFS decentralized asset storage.',
    techStack: [
      'React',
      'Redux',
      'Node.js',
      'MongoDB',
      'Solidity',
      'ERC-721',
      'Ethereum',
      'IPFS',
      'AWS',
      'SendGrid',
      'Winston',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Enforcing granular enterprise access security while coordinating asynchronous blockchain record verification.',
        solution:
          'Implemented JWT authentication with RBAC inside Node.js APIs alongside Winston structured logging to monitor every API request and security event.',
      },
      {
        challenge: 'Storing rich record properties efficiently without bloating on-chain smart contract storage.',
        solution:
          'Paired lightweight Solidity ERC-721 contracts on EVM chains with IPFS content addressing and structured MongoDB schemas managed by Node.js services.',
      },
    ],
    architectureFlow: [
      {
        layer: 'Frontend & Web3',
        component: 'React.js + Redux + Web3',
        detail: 'Modular UI, Redux state management, and Web3 blockchain interaction functions.',
      },
      {
        layer: 'API & Security Layer',
        component: 'Node.js REST & AWS API',
        detail: 'JWT authentication, RBAC, SendGrid, Winston logging, and AWS microservice bridge.',
      },
      {
        layer: 'Storage Layer',
        component: 'MongoDB + IPFS',
        detail: 'Structured MongoDB record schemas paired with decentralized IPFS asset storage.',
      },
      {
        layer: 'Blockchain Layer',
        component: 'ERC-721 on EVM Chains',
        detail: 'Solidity smart contracts anchoring verifiable digital record properties.',
      },
    ],
  },
  {
    id: 'defi-lending',
    index: '03',
    name: 'DeFi Lending & Borrowing Platform',
    shortTitle: 'DeFi Lending & Borrowing',
    category: 'FinTech · DeFi · Full-Stack Application',
    filterGroups: ['FinTech', 'Web3 & DeFi'],
    thumbnail: '/src/assets/images/project_defi_lending_1796637714141.jpg',
    accentTint: '#60A5FA',
    shortDescription:
      'A full-stack decentralized finance platform built with React, Redux, Node.js, Express.js, MongoDB, Redis, and Ethereum Solidity contracts for lending, borrowing, and yield farming.',
    overview:
      'A full-stack decentralized finance platform enabling users to supply liquidity, borrow digital assets, and participate in yield farming. The solution combines a React and Redux Web3 frontend, Node.js and Express.js REST APIs, real-time blockchain event listeners with MongoDB and Redis, and Ethereum Solidity smart contracts tested with Hardhat and OpenZeppelin.',
    businessProblem:
      'DeFi lending and borrowing platforms require deterministic smart contract rules for loans, repayments, and liquidations alongside real-time off-chain transaction monitoring so users can track portfolio positions accurately without delayed blockchain queries.',
    productObjectives: [
      'Architect and implement secure Solidity smart contracts for lending, borrowing, and yield farming on Ethereum.',
      'Build Node.js and Express.js REST APIs backed by MongoDB and Redis for responsive transaction tracking.',
      'Monitor on-chain loan activities, repayments, and liquidations in real time via blockchain event listeners.',
      'Connect smart contract workflows cleanly to a React and Redux Web3 frontend.',
    ],
    myRoleTitle: 'Full-Stack & Blockchain Developer',
    myContributions: [
      'Architected the smart contract flow and implemented lending, borrowing, and yield farming logic in Solidity on Ethereum using OpenZeppelin.',
      'Designed and implemented RESTful APIs in Node.js and Express.js to connect backend operations with the blockchain and MongoDB for transaction storage.',
      'Created a real-time transaction monitoring system in Node.js utilizing blockchain event listeners and Redis to track loan activities, repayments, and liquidations.',
      'Implemented Web3 functions in the React and Redux frontend to interact seamlessly with Ethereum smart contracts.',
      'Developed comprehensive Hardhat test cases to verify smart contract functionality against expected financial workflows.',
    ],
    platformScopeNote:
      'My responsibilities covered Solidity smart contract architecture and Hardhat testing, Node.js & Express.js REST APIs, real-time event monitoring with MongoDB and Redis, and Web3 integration in the React & Redux frontend.',
    keyFeatures: [
      'Ethereum Solidity smart contracts for collateralized lending, borrowing, and yield farming built with OpenZeppelin.',
      'Real-time Node.js event listener service tracking loan openings, repayments, and liquidations.',
      'Node.js & Express.js REST APIs backed by MongoDB transaction storage and Redis caching.',
      'React & Redux frontend integrated with Web3.js for wallet signing and live position tracking.',
    ],
    frontendLayer:
      'React and Redux web application implementing Web3 functions for wallet connectivity, token approvals, lending deposits, borrowing operations, and live portfolio state rendering.',
    backendArchitecture:
      'Node.js and Express.js backend exposing RESTful APIs alongside a dedicated real-time transaction monitoring worker listening to Ethereum smart contract events.',
    apiIntegrations:
      'Express.js REST endpoints for transaction history and portfolio reads, combined with Web3.js JSON-RPC provider calls and live event subscriptions.',
    databaseArchitecture:
      'MongoDB storing indexed loan histories, repayments, and liquidation records, paired with Redis caching to accelerate frequent position and pool queries.',
    blockchainIntegration:
      'Solidity smart contracts utilizing OpenZeppelin libraries deployed on Ethereum and thoroughly verified with automated Hardhat test suites.',
    cloudInfrastructure:
      'Node.js backend services connected to MongoDB, Redis, and Ethereum RPC infrastructure for reliable event ingestion and transaction broadcasting.',
    techStack: [
      'React',
      'Redux',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'Ethereum',
      'Solidity',
      'Hardhat',
      'OpenZeppelin',
      'Web3.js',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Tracking real-time loan states, repayments, and liquidation events accurately across asynchronous Ethereum blocks.',
        solution:
          'Built a Node.js event-listener monitoring service that captures smart contract events, persists structured state to MongoDB, and caches hot reads in Redis.',
      },
      {
        challenge: 'Ensuring financial business logic correctness across coupled lending, borrowing, and yield farming contracts.',
        solution:
          'Structured modular Solidity contracts using audited OpenZeppelin primitives and validated edge cases with comprehensive Hardhat test suites.',
      },
    ],
    architectureFlow: [
      {
        layer: 'Client Interface',
        component: 'React + Redux + Web3.js',
        detail: 'Lending, borrowing, and yield farming UI with direct wallet transaction signing.',
      },
      {
        layer: 'Backend & Monitor',
        component: 'Node.js & Express.js',
        detail: 'RESTful APIs and real-time event listeners tracking loans, repayments, and liquidations.',
      },
      {
        layer: 'Data & Caching',
        component: 'MongoDB + Redis',
        detail: 'MongoDB transaction ledger paired with Redis for low-latency state caching.',
      },
      {
        layer: 'Protocol Layer',
        component: 'Solidity / OpenZeppelin / Ethereum',
        detail: 'Lending, borrowing, and yield farming contracts tested with Hardhat.',
      },
    ],
  },
  {
    id: 'nft-minting',
    index: '04',
    name: 'NFT Minting Platform',
    shortTitle: 'NFT Minting Platform',
    category: 'Web3 · Digital Collectibles · Decentralized Application',
    filterGroups: ['Web3 & DeFi'],
    thumbnail: '/src/assets/images/project_nft_minting_1796637714634.jpg',
    accentTint: '#C8A882',
    shortDescription:
      'A decentralized digital collectibles application combining React, Web3.js / Ethers.js, Node.js, MongoDB, IPFS, and ERC-721 Solidity contracts across Ethereum and Polygon.',
    overview:
      'A full-stack Web3 application enabling creators and collectors to mint, verify, and manage ERC-721 digital collectibles across Ethereum and Polygon. The platform pairs a React frontend and Web3.js / Ethers.js wallet workflows with IPFS metadata storage, Node.js APIs, MongoDB indexing, and OpenZeppelin-based Solidity contracts.',
    businessProblem:
      'Creators and brands issuing digital collectibles need reliable minting workflows, standardized decentralized metadata storage, and low-friction multi-network support without exposing users to raw smart contract complexity.',
    productObjectives: [
      'Provide secure, OpenZeppelin-backed ERC-721 smart contracts for verifiable digital collectible ownership.',
      'Support seamless minting and asset management across Ethereum and Polygon networks.',
      'Store token media and metadata reliably using IPFS alongside indexed application data in MongoDB.',
      'Deliver responsive React UI workflows wired cleanly to wallets via Web3.js and Ethers.js.',
    ],
    myRoleTitle: 'Full-Stack & Blockchain Developer',
    myContributions: [
      'Developed ERC-721 NFT smart contracts in Solidity using OpenZeppelin standards for Ethereum and Polygon.',
      'Implemented NFT minting functionality, supply controls, and IPFS token metadata workflows.',
      'Built React frontend components with Web3.js and Ethers.js integrations for wallet connection, minting, and collectible display.',
      'Contributed to Node.js and Express.js backend endpoints and MongoDB metadata indexing for responsive gallery views.',
    ],
    platformScopeNote:
      'My contributions centered on ERC-721 Solidity smart contracts, IPFS metadata workflows, React Web3 frontend integration via Web3.js and Ethers.js, and Node.js / MongoDB indexing services.',
    keyFeatures: [
      'ERC-721 compliant Solidity smart contracts built on OpenZeppelin for Ethereum and Polygon.',
      'IPFS-backed decentralized token metadata and digital asset provenance workflows.',
      'React frontend with Web3.js / Ethers.js wallet connectivity and live mint transaction feedback.',
      'Node.js & Express.js APIs paired with MongoDB for fast collection indexing and gallery queries.',
    ],
    frontendLayer:
      'React web interface wired with Web3.js and Ethers.js to handle wallet signing, network switching across Ethereum and Polygon, minting transactions, and collectible display.',
    backendArchitecture:
      'Node.js and Express.js API layer supporting metadata preparation, IPFS upload coordination, and on-chain Transfer event indexing.',
    apiIntegrations:
      'Web3.js and Ethers.js JSON-RPC provider integrations alongside IPFS gateway APIs and Express.js REST endpoints.',
    databaseArchitecture:
      'Canonical NFT ownership lives on-chain via ERC-721 mappings, complemented by MongoDB collections indexing token metadata and collection views for fast frontend reads.',
    blockchainIntegration:
      'Solidity ERC-721 smart contracts leveraging OpenZeppelin libraries deployed across Ethereum and Polygon networks.',
    cloudInfrastructure:
      'Multi-network RPC connectivity for Ethereum and Polygon paired with IPFS decentralized storage and Node.js service hosting.',
    techStack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Solidity',
      'ERC-721',
      'OpenZeppelin',
      'Web3.js',
      'Ethers.js',
      'IPFS',
      'Ethereum',
      'Polygon',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Balancing network transaction costs with standard ERC-721 compatibility across wallets and marketplaces.',
        solution:
          'Implemented gas-conscious OpenZeppelin ERC-721 contracts deployable cleanly across both Ethereum and Polygon.',
      },
      {
        challenge: 'Ensuring reliable metadata permanence and responsive UI state during asynchronous mint confirmations.',
        solution:
          'Anchored token URIs to IPFS and synchronized mint events through Web3.js / Ethers.js listeners and MongoDB indexing.',
      },
    ],
    architectureFlow: [
      {
        layer: 'Application Layer',
        component: 'React dApp Interface',
        detail: 'Collectible gallery, minting flows, and Ethereum / Polygon network handling.',
      },
      {
        layer: 'Web3 & API Bridge',
        component: 'Web3.js / Ethers.js + Node.js',
        detail: 'Wallet signing, transaction receipts, and Express.js metadata indexing.',
      },
      {
        layer: 'Data & Media',
        component: 'IPFS + MongoDB',
        detail: 'Decentralized IPFS metadata storage paired with MongoDB collection indexing.',
      },
      {
        layer: 'Token Layer',
        component: 'Solidity ERC-721 (ETH / Polygon)',
        detail: 'OpenZeppelin ERC-721 minting contracts and verifiable ownership registry.',
      },
    ],
  },
  {
    id: 'cbdc-currency',
    index: '05',
    name: 'CBDC & Digital Currency Solutions',
    shortTitle: 'CBDC & Digital Currency',
    category: 'FinTech · Digital Currency · Enterprise Blockchain',
    filterGroups: ['FinTech', 'Enterprise'],
    thumbnail: '/src/assets/images/project_cbdc_currency_1796637715459.jpg',
    accentTint: '#94A3B8',
    shortDescription:
      'A full-stack digital currency platform built with React, Redux, Node.js, Express.js, MongoDB, Winston, and Solidity / OpenZeppelin smart contracts on Ethereum and Binance sidechain.',
    overview:
      'An enterprise digital currency platform exploring Central Bank Digital Currency (CBDC) issuance, asset management, and governed token workflows. The architecture combines a React and Redux frontend with Node.js and Express.js backend services, optimized MongoDB schemas, Winston structured logging, and Solidity / OpenZeppelin smart contracts running across Ethereum and Binance sidechain networks.',
    businessProblem:
      'Institutional digital currency platforms require controlled token minting, administrative account governance, secure user and transaction management, and comprehensive API audit logging across both off-chain systems and blockchain execution layers.',
    productObjectives: [
      'Architect and implement a React UI with seamless blockchain connectivity for digital currency operations.',
      'Build scalable Node.js and Express.js backend services for transaction processing, authentication, and user management.',
      'Design an optimized MongoDB schema for secure, structured digital currency and operational data storage.',
      'Develop Solidity and OpenZeppelin smart contracts for controlled CBDC minting, freezing, and asset management.',
    ],
    myRoleTitle: 'Full-Stack Developer / Senior Blockchain Developer',
    myContributions: [
      'Architected and implemented the React and Redux UI with seamless blockchain connectivity.',
      'Developed a scalable backend using Node.js and Express.js handling transaction processing, authentication, and user management.',
      'Designed and optimized MongoDB schemas for secure, structured, and scalable operational data storage.',
      'Implemented structured logging using Winston to track API calls, user activities, and system performance.',
      'Developed Solidity and OpenZeppelin smart contracts for controlled CBDC minting, freezing, and asset management on Ethereum and Binance sidechain.',
    ],
    platformScopeNote:
      'My contributions covered the React & Redux interface, Node.js & Express.js backend APIs, MongoDB schema design, Winston structured logging, and Solidity / OpenZeppelin CBDC smart contracts.',
    keyFeatures: [
      'Role-restricted Solidity and OpenZeppelin smart contracts for CBDC minting, freezing, and asset management.',
      'React & Redux web application with direct blockchain connectivity and operational dashboards.',
      'Scalable Node.js & Express.js REST backend handling authentication, user management, and transaction processing.',
      'Optimized MongoDB persistence paired with Winston structured logging for audit visibility.',
    ],
    frontendLayer:
      'React and Redux web portal engineered for currency issuance workflows, account administration, transaction status visibility, and seamless Web3 connectivity.',
    backendArchitecture:
      'Node.js and Express.js backend services handling user authentication, administrative access controls, transaction processing orchestration, and Winston structured logging.',
    apiIntegrations:
      'Express.js RESTful APIs bridging frontend administrative workflows with Ethereum and Binance sidechain RPC endpoints.',
    databaseArchitecture:
      'Optimized MongoDB schemas persisting user profiles, administrative records, transaction histories, and operational audit logs.',
    blockchainIntegration:
      'Solidity smart contracts utilizing OpenZeppelin security primitives deployed on Ethereum and Binance sidechain networks for controlled CBDC minting, transfers, and asset governance.',
    cloudInfrastructure:
      'Container-ready Node.js and Express.js API services backed by MongoDB, Winston centralized logging streams, and blockchain sidechain RPC nodes.',
    techStack: [
      'React',
      'Redux',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Solidity',
      'OpenZeppelin',
      'Ethereum',
      'Binance Sidechain',
      'Winston',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Implementing institutional currency governance such as controlled minting and account freezing with full auditability.',
        solution:
          'Built role-gated Solidity contracts using OpenZeppelin access controls paired with Winston structured logging in Node.js to capture every administrative and API event.',
      },
      {
        challenge: 'Maintaining consistent transaction records across fast sidechain settlement and off-chain user accounts.',
        solution:
          'Designed optimized MongoDB schemas and clean Express.js transaction orchestration endpoints coordinating off-chain authentication with on-chain settlement.',
      },
    ],
    architectureFlow: [
      {
        layer: 'Institutional Portal',
        component: 'React + Redux UI',
        detail: 'Currency operations dashboard with seamless blockchain connectivity.',
      },
      {
        layer: 'Backend Services',
        component: 'Node.js, Express.js & Winston',
        detail: 'Authentication, user management, transaction processing, and structured logging.',
      },
      {
        layer: 'Data Layer',
        component: 'MongoDB Database',
        detail: 'Optimized schemas for structured user records and transaction histories.',
      },
      {
        layer: 'Ledger Layer',
        component: 'Solidity / OpenZeppelin (ETH & BNB Sidechain)',
        detail: 'Controlled CBDC minting, freezing, and digital asset management contracts.',
      },
    ],
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconKey: 'frontend' | 'backend' | 'blockchain' | 'database' | 'cloud' | 'tools';
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Modern React & Next.js interfaces, state management & Web3 connectivity',
    iconKey: 'frontend',
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Redux Toolkit',
      'React Context API',
      'GraphQL',
      'Web3.js',
      'Ethers.js',
      'Responsive Design',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Scalable Node.js & NestJS services, APIs, messaging & real-time systems',
    iconKey: 'backend',
    skills: [
      'Node.js',
      'NestJS',
      'Express.js',
      'REST APIs',
      'GraphQL APIs',
      'WebSockets',
      'JWT & RBAC',
      'Kafka',
      'API Integration',
    ],
  },
  {
    id: 'blockchain',
    title: 'Blockchain & Web3',
    subtitle: 'Multi-chain smart contracts, security audits & Web3 protocol engineering',
    iconKey: 'blockchain',
    skills: [
      'Solidity',
      'Rust',
      'PyTeal',
      'Ethereum',
      'Polygon',
      'Solana',
      'BNB Chain',
      'Avalanche',
      'Algorand',
      'Solana SDK',
      'ERC-20',
      'ERC-721',
      'ERC-3643',
      'DeFi & RWA',
      'CBDC',
    ],
  },
  {
    id: 'database',
    title: 'Database & Caching',
    subtitle: 'Document stores, relational databases, caching & real-time data',
    iconKey: 'database',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase'],
  },
  {
    id: 'cloud',
    title: 'Cloud, DevOps & Observability',
    subtitle: 'Cloud storage, containers, monitoring, alerting & CI/CD workflows',
    iconKey: 'cloud',
    skills: [
      'AWS',
      'Amazon S3',
      'IPFS',
      'Docker',
      'Prometheus',
      'Grafana',
      'Winston',
      'GitHub',
      'GitLab',
      'CI/CD',
    ],
  },
  {
    id: 'tools',
    title: 'Testing, Tools & Integrations',
    subtitle: 'Smart contract frameworks, frontend testing & blockchain analytics APIs',
    iconKey: 'tools',
    skills: [
      'Hardhat',
      'Foundry',
      'Truffle',
      'OpenZeppelin',
      'Jest',
      'React Testing Library',
      'Cypress',
      'Chainalysis API',
      'Chainlink',
      'BitQuery',
      'DexScreener',
      'SolSniffer',
      'SendGrid',
      'Postman',
    ],
  },
];

export interface EngineeringStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const ENGINEERING_APPROACH: EngineeringStep[] = [
  {
    number: '01',
    title: 'Understand',
    summary: 'Analyze business requirements.',
    detail:
      'Translate product goals, compliance constraints, and stakeholder workflows into clear functional and technical specifications.',
  },
  {
    number: '02',
    title: 'Architect',
    summary: 'Design scalable application architecture.',
    detail:
      'Define service boundaries, MongoDB/PostgreSQL schemas, REST/GraphQL API contracts, cloud storage, and smart contract interfaces before writing code.',
  },
  {
    number: '03',
    title: 'Develop',
    summary: 'Build frontend, backend, APIs, and smart contracts.',
    detail:
      'Write clean, modular, maintainable code across React/Next.js interfaces, Node.js/NestJS/Express.js backend services, and Solidity/Rust smart contracts.',
  },
  {
    number: '04',
    title: 'Integrate',
    summary: 'Connect databases, external services, cloud systems, and blockchain networks.',
    detail:
      'Unify MongoDB, PostgreSQL, Redis, AWS, IPFS, compliance APIs like Chainalysis, and multi-chain networks into cohesive end-to-end workflows.',
  },
  {
    number: '05',
    title: 'Test',
    summary: 'Validate application functionality and reliability.',
    detail:
      'Verify business logic, edge cases, API contracts, and smart contracts using Jest, Cypress, Hardhat, Foundry, BDD scenarios, and security audits.',
  },
  {
    number: '06',
    title: 'Deliver',
    summary: 'Deploy, maintain, and continuously improve solutions.',
    detail:
      'Ship production-ready software with structured Winston logging, Prometheus/Grafana observability, GitHub/GitLab CI/CD, and ongoing optimization.',
  },
];

export interface LeadershipPillar {
  title: string;
  description: string;
}

export const LEADERSHIP_PILLARS: LeadershipPillar[] = [
  {
    title: 'Leading development initiatives',
    description:
      'Guiding multi-component engineering initiatives from initial R&D and technical scoping through execution and production delivery.',
  },
  {
    title: 'Coordinating developers',
    description:
      'Aligning distributed Solidity and full-stack developers across Agile milestones, branching strategies, and integration boundaries.',
  },
  {
    title: 'Technical architecture and solution design',
    description:
      'Authoring system architecture diagrams, whitepapers, pitch decks, and technical proposals tailored to business objectives.',
  },
  {
    title: 'Code reviews',
    description:
      'Maintaining engineering quality, clarity, and maintainability through rigorous pull request reviews across React, Node.js, and NestJS codebases.',
  },
  {
    title: 'Smart contract reviews',
    description:
      'Collaborating closely with senior technical leadership on Solidity smart contract audits, security checks, and gas-optimized design reviews.',
  },
  {
    title: 'Mentoring junior developers',
    description:
      'Conducting structured training programs and mentoring engineers in MERN stack, Solidity, EVM internals, and pragmatic debugging workflows.',
  },
  {
    title: 'Technical research',
    description:
      'Evaluating emerging standards such as ERC-3643, multi-chain SDKs (Ethereum, Polygon, Solana, Algorand), and AML compliance integrations.',
  },
  {
    title: 'Documentation and knowledge sharing',
    description:
      'Producing clear architectural specifications, integration guides, and whitepaper artifacts that accelerate team onboarding.',
  },
  {
    title: 'Problem-solving and engineering ownership',
    description:
      'Taking end-to-end accountability for resolving complex integration, observability, and performance challenges across full-stack, cloud, and blockchain layers.',
  },
];
