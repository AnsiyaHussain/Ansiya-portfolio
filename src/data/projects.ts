
export interface Project {
  id: string
  title: string
  shortDescription: string
  description: string
  problem: string
  solution: string
  features: string[]
  techStack: string[]
  category: (
    | 'Frontend'
    | 'Backend'
    | 'Full Stack'
    | 'Python'
    | 'React'
    | 'Django'
    | 'JavaScript'
    | 'REST API'
  )[]
  /** Mark up to 3 projects as default featured cards on the home page. */
  featured?: boolean
  githubUrl: string
  liveUrl: string
  timeline: string
  challenges: string
  lessonsLearned: string
  performanceMetrics: { label: string; value: string }[]
  architecture: string
  codeSnippet: {
    language: string
    filename: string
    code: string
  }
  futureImprovements: string[]
}

export const projectsData: Project[] = [
  {
    id: 'documind-ai',
    title: 'DocuMind AI',
    shortDescription:
      'An AI-powered document intelligence platform for semantic search and contextual question answering.',
    description:
      'DocuMind AI is a full-stack document intelligence platform that transforms static PDF files into searchable knowledge. Users can upload documents, extract and process their content, and ask questions to retrieve relevant answers with page-level references. Built with React, TypeScript, Django REST Framework, PostgreSQL and pgvector, it combines semantic retrieval with AI-powered question answering.',
    problem:
      'Finding specific information in lengthy PDF documents can be slow and frustrating. Traditional keyword searches often miss relevant information when users phrase their questions differently from the original document.',
    solution:
      'Developed an AI-powered retrieval-augmented generation (RAG) platform that extracts PDF content, divides it into manageable chunks, generates vector embeddings and retrieves relevant passages through semantic similarity search. The system uses authenticated REST APIs and user-level data isolation to provide contextual document-based answers.',
    features: [
      'Secure PDF uploads with automated text extraction and document processing.',
      'Intelligent text chunking with page references for traceable answers.',
      'Vector embeddings and cosine-similarity semantic search using pgvector.',
      'AI-powered question answering with retrieval-augmented generation (RAG).',
      'Source references and page-level citations to connect answers to uploaded documents.',
      'JWT authentication and user-specific document and conversation isolation.',
      'React and TypeScript interface for document management and interactive chat.'
    ],
    techStack: [
      'React',
      'TypeScript',
      'Python',
      'Django REST Framework',
      'PostgreSQL',
      'pgvector',
      'Gemini API'
    ],
    category: [
      'Full Stack',
      'Python',
      'React',
      'Django',
      'REST API'
    ],
    featured: true,
    githubUrl: 'https://github.com/AnsiyaHussain/Documind-AI',
    liveUrl: '#',
    timeline: '2026 - Present',
    challenges:
      'Building a reliable retrieval pipeline, managing vector embedding dimensions, improving semantic search relevance, maintaining document-level access isolation and handling questions when uploaded documents do not contain sufficient information.',
    lessonsLearned:
      'Gained practical experience with RAG architecture, vector databases, embedding generation, semantic retrieval, AI provider integration, secure API development and full-stack application design.',
    performanceMetrics: [],
    architecture:
      'React + TypeScript -> Django REST Framework -> PDF Processing -> Gemini Embeddings -> PostgreSQL + pgvector -> Semantic Retrieval -> AI Response',
    codeSnippet: {
      language: 'text',
      filename: 'Project Source',
      code: 'Explore the complete implementation on GitHub.'
    },
    futureImprovements: [
      'Deploy the platform with production-ready cloud infrastructure.',
      'Add support for additional document formats.',
      'Improve retrieval quality with advanced hybrid search and reranking.',
      'Introduce document collections and collaborative workspaces.'
    ]
  },

  {
    id: 'cicada-rise',
    title: 'Cicada Rise',
    shortDescription:
      'A full-stack e-commerce platform built for a contemporary clothing brand.',
    description:
      'Cicada Rise is a full-stack e-commerce platform developed for a clothing brand, combining a customer-facing storefront with an administrative management system. The platform supports product discovery, variant selection, shopping workflows and WhatsApp-based ordering, while providing administrators with tools to manage products, inventory and customer orders.',
    problem:
      'Small clothing businesses often rely on disconnected tools to manage product listings, stock availability and customer orders. This can make daily operations difficult to organize and create an inconsistent shopping experience.',
    solution:
      'Built an integrated e-commerce platform with a responsive storefront and an ERP-style administrative dashboard. The system centralizes product and inventory management, supports customer shopping workflows and simplifies order enquiries through WhatsApp integration.',
    features: [
      'Responsive storefront with product categories, search and product details.',
      'Product variants with size selection and stock management.',
      'Shopping cart, wishlist, customer accounts and order history.',
      'Administrative dashboard for product, inventory and order management.',
      'Role-based access control for administrative operations.',
      'WhatsApp integration for streamlined customer ordering.',
      'PDF invoice generation and order management workflows.',
      'PostgreSQL database configuration and Gunicorn deployment preparation.'
    ],
    techStack: [
      'Python',
      'Django',
      'PostgreSQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Gunicorn'
    ],
    category: [
      'Full Stack',
      'Python',
      'Django'
    ],
    featured: true,
    githubUrl: 'https://github.com/AnsiyaHussain/Cicada-Rise',
    liveUrl: '#',
    timeline: '2026 - Present',
    challenges:
      'Integrating customer shopping workflows with inventory management, maintaining accurate product variant availability, implementing administrative permissions and connecting order workflows with WhatsApp.',
    lessonsLearned:
      'Developed practical experience in building business-oriented e-commerce applications, designing relational database models, managing inventory workflows, implementing role-based permissions and preparing Django applications for deployment.',
    performanceMetrics: [],
    architecture:
      'Customer/Admin Browser -> Django Application -> Business Logic and Authentication -> PostgreSQL Database -> Gunicorn',
    codeSnippet: {
      language: 'text',
      filename: 'Project Source',
      code: 'Explore the complete implementation on GitHub.'
    },
    futureImprovements: [
      'Integrate a secure online payment gateway.',
      'Introduce advanced sales and inventory analytics.',
      'Add automated order status notifications.',
      'Expand product discovery with advanced filtering and recommendations.'
    ]
  },

  {
    id: 'hotel-hive',
    title: 'Hotel Hive',
    shortDescription:
      'A hotel management system for reservations, room availability, guest services and billing.',
    description:
      'Hotel Hive is a database-driven hotel management system designed to streamline essential hotel operations through a centralized web application. Built with Python, Django and PostgreSQL, it enables front-desk staff and administrators to manage room availability, guest reservations, check-in and check-out activities, staff access and billing from one platform.',
    problem:
      'Managing hotel operations manually can result in reservation conflicts, inaccurate room availability, fragmented guest records and time-consuming billing processes. Hotel staff need a centralized system to coordinate reservations, room status, guest information and administrative activities.',
    solution:
      'Developed a web-based hotel management platform that brings essential hotel workflows into one system. It combines an interactive room availability calendar, guest reservation management, check-in and check-out workflows, role-based staff access, automated billing, receipt generation and revenue summary reporting.',
    features: [
      'Interactive room availability calendar with room status tracking.',
      'Guest reservation management with check-in and check-out workflows.',
      'Role-based staff access for front-desk operators and administrative managers.',
      'Centralized room and guest information management.',
      'Automated billing and receipt generation.',
      'Revenue summary reports for hotel administration and operational oversight.'
    ],
    techStack: [
      'Python',
      'Django',
      'HTML5',
      'CSS3',
      'PostgreSQL'
    ],
    category: [
      'Full Stack',
      'Python',
      'Django'
    ],
    featured: true,
    githubUrl: 'https://github.com/AnsiyaHussain/hotel-management',
    liveUrl: '#',
    timeline: 'Jan 2026 - Present',
    challenges:
      'Designing coordinated hotel workflows, maintaining accurate room availability, organizing guest reservation records and implementing appropriate access controls for different staff roles.',
    lessonsLearned:
      'Strengthened practical skills in Django application development, PostgreSQL database design, reservation workflows, role-based access control and building database-driven business applications.',
    performanceMetrics: [],
    architecture:
      'Browser-based Frontend -> Django Application and Business Logic -> PostgreSQL Database -> Gunicorn Application Server',
    codeSnippet: {
      language: 'text',
      filename: 'Project Source',
      code: 'Explore the complete implementation on GitHub.'
    },
    futureImprovements: [
      'Add online booking and reservation confirmation.',
      'Introduce advanced occupancy and revenue analytics.',
      'Add email notifications for reservations and check-in reminders.',
      'Improve the dashboard with more detailed operational insights.'
    ]
  },


  {
    id: 'linguaflow',
    title: 'LinguaFlow',
    shortDescription:
      'A voice-first multilingual platform for real-time translation, speech interaction and language learning.',
    description:
      'LinguaFlow is a multilingual communication and language-learning platform designed to make translation more natural and interactive. Users can speak or type in one language, translate their messages into another, listen to the translated speech with target-language pronunciation and practice speaking through interactive exercises. Built with WordPress, PHP and JavaScript, the platform integrates browser-based speech technologies, REST APIs and Progressive Web App capabilities to deliver an accessible, mobile-first experience.',
    problem:
      'Language barriers can make everyday communication and language learning difficult. Traditional translation tools often focus on converting text without providing an integrated experience for speech interaction, pronunciation practice and ongoing vocabulary learning.',
    solution:
      'Developed a voice-first multilingual platform that combines speech recognition, text translation and target-language speech synthesis. By separating these capabilities into dedicated workflows, LinguaFlow provides an interactive experience for communication and pronunciation practice across multiple languages.',
    features: [
      'Voice input using browser-based speech recognition.',
      'Text and voice translation across 10+ languages.',
      'Target-language speech synthesis for listening to translated messages.',
      'Interactive pronunciation practice with speech feedback.',
      'Arabic right-to-left (RTL) language support.',
      'Mobile-first Progressive Web App (PWA) experience.',
      'Saved translations notebook for revisiting useful phrases and vocabulary.',
      'Support for English, French, Spanish, German, Italian, Portuguese, Arabic, Hindi, Kannada and Malayalam.'
    ],
    techStack: [
      'WordPress',
      'PHP',
      'JavaScript',
      'REST APIs',
      'Web Speech API',
      'MediaRecorder API',
      'Progressive Web App (PWA)'
    ],
    category: [
      'Frontend',
      'Backend',
      'JavaScript',
      'REST API'
    ],
    githubUrl: 'https://github.com/AnsiyaHussain/LinguaFlow',
    liveUrl: '#',
    timeline: '2026',
    challenges:
      'Integrating browser-based speech recognition and speech synthesis with multilingual translation workflows, handling differences in language support, implementing Arabic RTL layouts and creating a consistent experience across desktop and mobile devices.',
    lessonsLearned:
      'Gained practical experience with WordPress and PHP development, browser speech technologies, REST API integration, multilingual interface design, RTL support and Progressive Web App development.',
    performanceMetrics: [],
    architecture:
      'User Interface -> JavaScript -> Speech Recognition / Translation Workflow -> REST APIs -> Target-Language Speech Synthesis',
    codeSnippet: {
      language: 'text',
      filename: 'Project Source',
      code: 'Explore the complete implementation on GitHub.'
    },
    futureImprovements: [
      'Expand language and regional accent support.',
      'Improve pronunciation feedback with more detailed assessment.',
      'Introduce user accounts and synchronized learning history.',
      'Enhance offline access and PWA capabilities.'
    ]
  },

  {
    id: 'college-library-management',
    title: 'College Library Management System',
    shortDescription:
      'A database-driven application for managing college library operations.',
    description:
      'A college library management project developed to organize and simplify library-related operations. The application is built to provide a centralized approach to managing library records and resources.',
    problem:
      'Managing library resources and records manually can make it difficult to organize information and keep track of library operations.',
    solution:
      'Developed a library management application with a structured approach to organizing library data and supporting library-related workflows.',
    features: [
      'Library management functionality — details to be updated.'
    ],
    techStack: [
      'To be updated'
    ],
    category: [
      'Full Stack',
      'Python'
    ],
    githubUrl: 'https://github.com/AnsiyaHussain/College-Library-Management',
    liveUrl: '#',
    timeline: 'To be updated',
    challenges:
      'Project-specific challenges to be updated.',
    lessonsLearned:
      'Project-specific learning outcomes to be updated.',
    performanceMetrics: [],
    architecture:
      'To be updated after reviewing the project implementation.',
    codeSnippet: {
      language: 'text',
      filename: 'Project Source',
      code: 'Explore the project repository on GitHub.'
    },
    futureImprovements: []
  }

]
