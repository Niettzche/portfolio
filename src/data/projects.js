export const projects = [
    {
        id: "welparents",
        title: "Welparents",
        description: "Multi-tenant directory platform with RAG (AI) search capabilities. Parents can search in natural language to find relevant services.",
        tags: ["React", "Flask", "RAG/Embeddings"],
        video: null,
        poster: null,
        type: "featured",
        link: "#",
        fullDescription: {
            role: "Tech Lead",
            year: "2024",
            status: "Production",
            challenge: "Parents often struggle to find specific services for their children using traditional keyword search. The goal was to create a semantic search engine that understands context (e.g., 'I need a piano teacher for a 5-year-old with ADHD'). Furthermore, the system needed to scale to support hundreds of distinct service providers (tenants) with data isolation.",
            solution: "We engineered a hybrid architecture. The backend uses Flask to orchestrate RAG pipelines, converting user queries into vector embeddings. These interact with a vector database to retrieve contextually relevant results rather than just keyword matches. For the frontend, we built a highly responsive React application. To ensure data privacy and separation, we implemented row-level security within our PostgreSQL cluster.",
            stack: ["Python 3.11", "PostgreSQL", "Docker", "React 18", "OpenAI API", "Redis"],
            features: ["RAG-based search engine", "Multi-tenant architecture", "Automated lead scoring", "Real-time analytics dashboard"]
        }
    },
    {
        id: "mastercreators",
        title: "MasterCreators",
        description: "Lead automation system and CRM data layer.",
        tags: ["MariaDB", "Data Modeling", "CRM"],
        video: null,
        poster: null,
        type: "standard",
        link: "#",
        fullDescription: {
            role: "Systems Architect",
            year: "2023",
            status: "Production",
            challenge: "Handling millions of leads with complex relationship mapping while maintaining sub-second query times.",
            solution: "Designed a normalized database schema optimized for read-heavy operations with strategic indexing.",
            stack: ["MariaDB", "Python", "Redis", "FastAPI"],
            features: ["Custom ORM Layer", "Automated Pipelines", "Legacy Data Migration"]
        }
    },
    {
        id: "mitc-socios",
        title: "MITC Socios",
        description: "Internal directory & admin panel.",
        tags: ["Internal Tool", "RBAC"],
        video: null,
        poster: null,
        type: "standard",
        link: "#"
    },
    {
        id: "lenguas-nativas",
        title: "Lenguas Nativas",
        description: "Translation app for indigenous languages.",
        tags: ["React Native", "Flask"],
        video: "video.mp4",
        poster: "https://placehold.co/800x600/1a1a1a/FFF?text=Lenguas+Nativas",
        type: "featured",
        link: "#"
    },
    {
        id: "analytics-dashboard",
        title: "Analytics Dashboard",
        description: "Real-time data visualization for enterprise metrics.",
        tags: ["D3.js", "Vue", "AWS"],
        video: null,
        poster: null,
        type: "standard",
        link: "#"
    },
     {
        id: "legacy-migration",
        title: "Legacy System Migration",
        description: "Migrating monilithic PHP apps to microservices.",
        tags: ["Docker", "Kubernetes", "Go"],
        video: null,
        poster: null,
        type: "standard",
        link: "#"
    }
];