export interface ChallengeItem {
  title: string;
  description: string;
  tag?: string;
}

export interface TechCategory {
  category: string;
  skills: string[];
}

export interface CoreFeature {
  title: string;
  description: string;
}

export interface CaseStudy {
  organization?: string;
  projectType?: string;
  platforms?: string;
  overview: string;
  problem?: string;
  categoryLabel?: string;
  statusLabel?: string;
  goals?: string[];
  coreFeatures?: CoreFeature[];
  challenges: ChallengeItem[];
  architecture?: string;
  categorizedTech?: TechCategory[];
  techStack: string[];
  deliverables?: string[];
  outcomeAndLearnings?: string;
  futureImprovements?: string[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  bgColor: string;
  description: string;
  tags: string[];
  link: string;
  embedUrl?: string;
  image?: string;
  caseStudy: CaseStudy;
}

export const projectsData: Project[] = [
  {
    slug: "cliops",
    title: "CLIOPS",
    subtitle: "CLINIC MANAGEMENT SOFTWARE",
    bgColor: "bg-gradient-to-br from-slate-900 via-blue-800 to-blue-600",
    description: "Cliops is a clinic management system designed to bring essential clinic workflows into one platform, supporting appointments, patient records, digital prescriptions, billing, analytics, and dental laboratory management.",
    tags: ["NEXT.JS", "TYPESCRIPT", "NODE.JS", "MONGODB", "REACT NATIVE"],
    link: "https://cliops.in/",
    image: "/cliops.png",
    caseStudy: {
      organization: "TechnoFuzn Products Pvt. Ltd.",
      projectType: "Full-stack clinic management software",
      platforms: "Web and mobile",
      categoryLabel: "CLINIC MANAGEMENT SAAS",
      statusLabel: "PRODUCTION · WEB & MOBILE",
      overview: "Cliops is a clinic management system designed to bring essential clinic workflows into one platform. It supports appointment scheduling, patient management, digital prescriptions, billing, treatment workflows, clinic analytics, and dental laboratory management across web and mobile experiences. The application connects user-facing interfaces with backend APIs and database-driven workflows, helping organize clinic operations within a unified system.",
      problem: "Clinic operations involve multiple connected activities, from managing appointments and patient information to preparing prescriptions, handling billing, and coordinating treatment or laboratory workflows. Keeping these activities organized requires consistent data handling and interfaces that support the different responsibilities of clinic users. Cliops brings these workflows together in a shared application experience across web and mobile.",
      goals: [
        "Support key clinic workflows through a unified application.",
        "Connect frontend and mobile interfaces to backend APIs and database operations.",
        "Apply authentication and role-based permissions to protected modules.",
        "Maintain a consistent and responsive experience across web and mobile platforms.",
        "Make clinic data and workflows accessible through clear, reusable interfaces."
      ],
      coreFeatures: [
        {
          title: "Appointment Scheduling & Patient Management",
          description: "Supports appointment-related workflows and patient management through application interfaces connected to backend APIs and MongoDB."
        },
        {
          title: "Digital Prescriptions & Treatment Workflows",
          description: "Provides functionality for digital prescriptions and treatment-related workflows, connecting clinic interfaces to the application's backend services."
        },
        {
          title: "Billing & Clinic Analytics",
          description: "Includes billing functionality and clinic analytics modules to support operational workflows and access to clinic-related information."
        },
        {
          title: "Dental Laboratory Management",
          description: "Includes dental laboratory management functionality as part of the broader clinic workflow system."
        },
        {
          title: "Speech-to-Text Documentation",
          description: "Includes speech-to-text functionality to support hands-free clinical documentation workflows for healthcare practitioners."
        },
        {
          title: "Unified Web & Mobile Workflows",
          description: "Supports workflows across the Next.js web application and React Native mobile application, with frontend interfaces integrated with backend APIs and MongoDB."
        }
      ],
      challenges: [
        {
          title: "Connecting Interdependent Clinic Workflows",
          description: "Clinic modules such as appointments, patient management, billing, and treatment workflows depend on consistent data exchange. I developed frontend and backend functionality and integrated REST APIs with database-driven workflows to connect these areas.",
          tag: "REST APIs & MongoDB"
        },
        {
          title: "Securing APIs and Application Access",
          description: "Protected clinic modules require authentication and permission checks. I built secure RESTful APIs using JWT authentication and Role-Based Access Control (RBAC), implementing backend business logic and restricting access according to application roles.",
          tag: "JWT & RBAC"
        },
        {
          title: "Creating Reusable and Responsive Interfaces",
          description: "The application includes multiple workflows that need a consistent interface. I designed reusable UI components with React.js, Next.js, TypeScript, and Tailwind CSS to maintain consistent layouts and responsive behavior.",
          tag: "Design System"
        },
        {
          title: "Supporting Both Web and Mobile Applications",
          description: "Web and mobile experiences need to interact with the same backend services. I contributed to end-to-end workflows across the web application and React Native mobile app, including screens, reusable components, API integrations, and application workflows.",
          tag: "Next.js & React Native"
        }
      ],
      architecture: "The application uses a full-stack architecture with a Next.js and React-based web interface, a Node.js and Express.js backend, and MongoDB for data persistence. REST APIs connect the user interfaces to backend business logic and database operations. The React Native mobile application integrates with backend APIs to support mobile workflows. JWT authentication and RBAC are used to protect API operations and role-specific functionality.",
      categorizedTech: [
        {
          category: "Frontend & Mobile",
          skills: ["Next.js", "React.js", "React Native", "TypeScript", "Tailwind CSS"]
        },
        {
          category: "Backend & APIs",
          skills: ["Node.js", "Express.js", "REST APIs"]
        },
        {
          category: "Database & Security",
          skills: ["MongoDB", "JWT", "RBAC"]
        }
      ],
      techStack: ["Next.js", "React.js", "TypeScript", "React Native", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "RBAC", "Tailwind CSS"],
      outcomeAndLearnings: "The work contributed to a connected clinic management product covering multiple operational workflows across web and mobile. It provided practical experience with full-stack feature development, API integration, authentication and authorization, reusable UI architecture, database-driven workflows, and React Native application development.",
      futureImprovements: [
        "Expanding automated testing across critical clinical modules.",
        "Strengthening monitoring around high-concurrency workflows.",
        "Measuring workflow completion times and optimizing API latency."
      ]
    }
  },
  {
    slug: "technofuzn-web",
    title: "TECHNOFUZN WEB",
    subtitle: "CORPORATE WEBSITE & DYNAMIC BLOG",
    bgColor: "bg-gradient-to-br from-[#e6cda3] via-[#8c6b4a] to-[#2a1b12]",
    description: "The TechnoFuzn website is a responsive corporate website built to present the company's products and information through reusable page components, structured content, and dynamic blog architecture.",
    tags: ["NEXT.JS", "REACT", "TAILWIND CSS", "SEO"],
    link: "https://technofuzn.com/",
    image: "/technofuzn.png",
    caseStudy: {
      organization: "TechnoFuzn Products Pvt. Ltd.",
      projectType: "Corporate website and content platform",
      categoryLabel: "CORPORATE WEBSITE & BLOG",
      statusLabel: "PRODUCTION WEB PLATFORM",
      overview: "The TechnoFuzn website is a responsive corporate website built to present the company's products and information through reusable page components and structured content. It includes product pages, navigation, content sections, and a dynamic blog experience with listing and individual article pages.",
      problem: "A corporate website needs to present information clearly across devices while keeping layouts consistent and making published content easy to browse. Blog content also needs a reusable structure so that listing pages and individual articles can share common components and routing patterns. The website brings these needs together through a component-based frontend and dynamic blog functionality.",
      goals: [
        "Build and maintain a responsive corporate website.",
        "Reuse components and layouts across website sections.",
        "Provide dynamic blog listing and article pages.",
        "Organize product and company content in a consistent design system.",
        "Implement SEO-focused metadata and page structures.",
        "Maintain and improve the production website through debugging and ongoing enhancements."
      ],
      coreFeatures: [
        {
          title: "Responsive Corporate Pages",
          description: "Reusable UI components and responsive layouts support the website's product pages, navigation, and content sections."
        },
        {
          title: "Dynamic Blog Listing",
          description: "A blog listing experience presents published articles through structured, reusable components."
        },
        {
          title: "Individual Blog Pages & Routing",
          description: "Individual article pages render structured content through dedicated routes and reusable blog components."
        },
        {
          title: "Product Pages & Navigation",
          description: "Product pages and site navigation organize company information and help visitors move between website sections."
        },
        {
          title: "SEO-Focused Page Structure",
          description: "Page metadata, structured content, and SEO-focused layouts support discoverability and a clear content hierarchy."
        },
        {
          title: "Production Maintenance & Enhancements",
          description: "Ongoing work includes debugging, API integration, responsive design improvements, performance optimization, and other website enhancements."
        }
      ],
      challenges: [
        {
          title: "Reusing Components Across Multiple Pages",
          description: "Repeated page patterns can lead to inconsistent layouts and duplicated code. I developed reusable UI components and layouts to maintain a more consistent design system across the website.",
          tag: "Design System"
        },
        {
          title: "Implementing Dynamic Blog Functionality",
          description: "The blog requires a consistent experience between the listing page and individual articles. I implemented blog listing functionality, article pages, routing, structured content rendering, and reusable blog components.",
          tag: "Dynamic Routing"
        },
        {
          title: "Supporting Responsive Layouts",
          description: "Website sections need to work across different screen sizes. I developed responsive layouts and refined UI components to maintain usability across devices.",
          tag: "Responsive UI"
        },
        {
          title: "Organizing SEO-Friendly Content",
          description: "Search-friendly website structure requires meaningful metadata and organized page content. I worked on page metadata, structured content, and SEO-focused layouts without relying on unsupported claims about search performance.",
          tag: "SEO Architecture"
        },
        {
          title: "Maintaining a Production Website",
          description: "Production websites require continued debugging and incremental improvement. I worked on API integration, performance optimization, responsive behavior, and ongoing fixes across the application.",
          tag: "Maintenance & Perf"
        }
      ],
      architecture: "The website uses Next.js and React.js with TypeScript and Tailwind CSS. Reusable components provide shared layouts and UI patterns, while dynamic routing supports blog listing and individual article pages. Page metadata and structured content support the website's SEO implementation.",
      categorizedTech: [
        {
          category: "Framework & UI",
          skills: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"]
        },
        {
          category: "Content & Routing",
          skills: ["Dynamic Blog Routes", "Reusable Content Components"]
        },
        {
          category: "SEO & Integration",
          skills: ["SEO Metadata", "Structured Content", "REST APIs"]
        }
      ],
      techStack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "REST APIs", "SEO Metadata"],
      outcomeAndLearnings: "The work supported a responsive corporate website with reusable UI components, product pages, dynamic blog functionality, and SEO-focused content structure. It provided experience maintaining a production frontend, organizing content-driven routes, improving responsive behavior, and implementing incremental website enhancements.",
      futureImprovements: [
        "Automated accessibility checks and regression tests for blog routes.",
        "Performance monitoring and continuous Core Web Vitals optimization.",
        "Streamlined content publishing workflows."
      ]
    }
  },
  {
    slug: "hrms",
    title: "HRMS",
    subtitle: "HUMAN RESOURCE MANAGEMENT SYSTEM",
    bgColor: "bg-gradient-to-br from-stone-800 via-neutral-900 to-black",
    description: "An internal production-ready HRMS designed to centralize employee management, attendance, leave management, HR analytics, document generation, and digital signatures.",
    tags: ["NEXT.JS", "POSTGRESQL", "PRISMA", "NODE.JS"],
    link: "#",
    image: "/hrms.png",
    caseStudy: {
      organization: "TechnoFuzn Products Pvt. Ltd.",
      projectType: "Internal HR management application",
      categoryLabel: "ENTERPRISE HR SOFTWARE",
      statusLabel: "INTERNAL PRODUCTION SYSTEM",
      overview: "The Human Resource Management System is an internal application designed to centralize employee management, attendance, leave management, HR analytics, and organizational workflows. It supports distinct workflows for Admins, Managers, Employees, and Interns, with role-based access to application functionality. The system also includes automated HR document generation, digital signature functionality, and leave analytics dashboards.",
      problem: "HR processes involve employee records, attendance, leave requests, reporting, and formal documentation. Managing these activities across separate workflows can create extra administrative effort and make access control more difficult to maintain. The HRMS brings these functions into a shared application with role-specific workflows and database-backed functionality.",
      goals: [
        "Centralize employee and HR workflows.",
        "Support different responsibilities for Admins, Managers, Employees, and Interns.",
        "Protect role-specific modules and administrative operations.",
        "Generate HR documents from employee data.",
        "Provide leave analytics and visual reporting.",
        "Maintain a structured data layer using PostgreSQL and Prisma ORM."
      ],
      coreFeatures: [
        {
          title: "Role-Specific Access",
          description: "The application supports Admin, Manager, Employee, and Intern workflows. JWT authentication, RBAC, and frontend route protection restrict access to protected modules and administrative functionality."
        },
        {
          title: "Employee Management",
          description: "Employee management functionality supports employee-related records and organizational workflows."
        },
        {
          title: "Attendance & Leave Management",
          description: "The application includes attendance and leave management modules connected to the underlying database and role-specific interfaces."
        },
        {
          title: "HR Analytics & Leave Dashboards",
          description: "Leave analytics dashboards include time-range filtering and chart visualizations to help users review HR-related information."
        },
        {
          title: "Automated HR Document Generation",
          description: "The system generates internship completion, experience, joining, relieving, and promotion letters using dynamic employee data, with PDF generation for document output."
        },
        {
          title: "Digital Signatures",
          description: "Digital signature functionality supports customizable text signatures and font options, with signatures integrated into generated HR documents."
        }
      ],
      challenges: [
        {
          title: "Enforcing Role-Based Access",
          description: "Different users need different permissions. I implemented JWT authentication and RBAC, along with frontend route protection, to secure application modules and restrict Admin/Manager functionality.",
          tag: "JWT & RBAC"
        },
        {
          title: "Modeling HR Data and Workflows",
          description: "Employee, attendance, and leave workflows rely on structured data. I developed these modules using PostgreSQL and Prisma ORM, connecting the frontend and backend to database-backed application logic.",
          tag: "PostgreSQL & Prisma"
        },
        {
          title: "Generating Documents from Dynamic Data",
          description: "HR letters need to include employee-specific information and produce usable documents. I implemented automated document generation for multiple letter types using dynamic employee data and PDF generation.",
          tag: "PDF Generation"
        },
        {
          title: "Integrating Digital Signatures",
          description: "Document generation required a way to customize and include signatures. I implemented text-based signature customization, font options, and integration into generated HR documents.",
          tag: "Digital Signatures"
        },
        {
          title: "Making Leave Analytics Easier to Explore",
          description: "HR reporting needs to present relevant information clearly. I built and enhanced leave analytics dashboards with time-range filters and chart visualizations.",
          tag: "Chart Visualizations"
        }
      ],
      architecture: "The application uses Next.js and React.js for the frontend, Node.js for backend functionality, and PostgreSQL for persistent data. Prisma ORM supports database access and data operations. JWT authentication and role-based access patterns support protected workflows, while document-generation functionality produces HR letters using dynamic employee data.",
      categorizedTech: [
        {
          category: "Frontend & Analytics",
          skills: ["Next.js", "React.js", "Chart Visualizations", "Time-Range Filters"]
        },
        {
          category: "Backend & Database",
          skills: ["Node.js", "PostgreSQL", "Prisma ORM"]
        },
        {
          category: "Security & Documents",
          skills: ["JWT", "RBAC", "Route Protection", "PDF Generation"]
        }
      ],
      techStack: ["Next.js", "React.js", "Node.js", "PostgreSQL", "Prisma ORM", "JWT", "RBAC", "PDF Generation", "Chart Visualizations"],
      outcomeAndLearnings: "The work contributed to an internal HRMS covering employee management, attendance, leave workflows, analytics, document generation, and digital signatures. It provided experience with role-specific application design, relational database workflows, ORM-based data access, PDF generation, and data visualization.",
      futureImprovements: [
        "Automated tests for permission boundaries.",
        "Audit trails for sensitive HR operations.",
        "Document template versioning and accessibility improvements for dashboards."
      ]
    }
  },
  {
    slug: "whatatool",
    title: "WHATATOOL",
    subtitle: "BROWSER-BASED AI IMAGE EDITING",
    bgColor: "bg-gradient-to-br from-[#1a1c29] via-[#2d2b38] to-[#1e1e24]",
    description: "WhatATool is an image editing platform that brings several image utilities into one interface, including background removal, image upscaling, object erasing, and watermark removal.",
    tags: ["NEXT.JS 15", "AI", "REACT", "TAILWIND CSS 4"],
    link: "https://whatatool.vercel.app/",
    image: "/whatatool.png",
    caseStudy: {
      projectType: "AI-powered image utility platform",
      categoryLabel: "AI IMAGE PROCESSING",
      statusLabel: "BROWSER-BASED · ON-DEVICE AI",
      overview: "WhatATool is an image editing platform that brings several image utilities into one interface, including background removal, image upscaling, object erasing, and watermark removal. The experience is designed to make common image-editing tasks easier to discover and complete through a streamlined web interface. The background-removal feature integrates @imgly/background-removal to process supported images locally in the browser using WebAssembly-based technology.",
      problem: "Users may need separate tools for removing image backgrounds, enhancing images, or removing unwanted elements. Switching between multiple interfaces can make simple image-editing tasks unnecessarily cumbersome. WhatATool brings multiple utilities into one product experience, with a consistent interface for selecting a tool, providing an image, and accessing the resulting output.",
      goals: [
        "Bring multiple image utilities into one interface.",
        "Simplify the upload, processing, preview, and export workflow.",
        "Provide browser-based processing for supported tools.",
        "Maintain consistent interactions across different utilities.",
        "Use modular components and tool-specific sections to support maintainability.",
        "Create a responsive interface for desktop and mobile users."
      ],
      coreFeatures: [
        {
          title: "AI Background Removal",
          description: "The background-removal tool uses @imgly/background-removal with WebAssembly-based processing to identify the foreground subject and generate an output with a transparent background locally in the browser."
        },
        {
          title: "Image Upscaling",
          description: "Provides an image-upscaling utility designed to enhance image resolution and clarity within the tool suite."
        },
        {
          title: "AI Eraser",
          description: "Provides an interface for removing unwanted image elements seamlessly."
        },
        {
          title: "Watermark Removal",
          description: "Includes a dedicated watermark-removal tool to clean up unwanted overlays from supported graphics."
        },
        {
          title: "Local Upload & Image Preview",
          description: "Supports selecting or dropping an image into a tool and previewing the selected content before or after processing."
        },
        {
          title: "Image Comparison & Export",
          description: "Provides image comparison and downloadable output functionality, including PNG export for supported workflows."
        }
      ],
      challenges: [
        {
          title: "Integrating Browser-Based AI Processing",
          description: "The background-removal workflow requires model initialization and image processing in the browser. I integrated @imgly/background-removal and its WebAssembly-based processing to support local background removal without sending the input image to a remote processing server for that operation.",
          tag: "WebAssembly · AI"
        },
        {
          title: "Managing the Image-Processing Workflow",
          description: "The workflow coordinates file selection, local image reading, processing, result generation, and export. Clear loading, success, and error states are important so users understand what the application is doing.",
          tag: "Client Pipeline"
        },
        {
          title: "Building a Modular Application Architecture",
          description: "The project separates app routes, reusable components, tool-specific sections, custom hooks, and shared utilities. This helps common UI patterns remain consistent while each tool can maintain its own processing logic.",
          tag: "Next.js App Router"
        },
        {
          title: "Designing an Intuitive Editing Experience",
          description: "Drag-and-drop uploads, image previews, comparison interfaces, responsive layouts, and subtle interactions help users move through image-editing tasks without unnecessary complexity.",
          tag: "UI/UX & Interactions"
        }
      ],
      architecture: "The application uses Next.js 15 and the App Router, with React components and Tailwind CSS 4 for the user interface. Its source structure separates routes, shared UI components, tool-specific sections, custom hooks, and common utilities. The background-removal tool integrates @imgly/background-removal for browser-based processing.",
      categorizedTech: [
        {
          category: "Framework & Routing",
          skills: ["Next.js 15", "App Router", "React"]
        },
        {
          category: "Processing & AI",
          skills: ["@imgly/background-removal", "WebAssembly"]
        },
        {
          category: "Styling & UI Primitives",
          skills: ["Tailwind CSS 4", "Radix UI", "Framer Motion", "Lucide React"]
        }
      ],
      techStack: ["Next.js 15", "React", "Tailwind CSS 4", "@imgly/background-removal", "WebAssembly", "Framer Motion", "Radix UI", "Lucide React"],
      outcomeAndLearnings: "WhatATool brings several image utilities together in a consistent interface and demonstrates the integration of browser-based image processing into a modern web application. The project provided experience with client-side AI integration, image-processing workflows, modular frontend architecture, reusable components, and interactive responsive UI design.",
      futureImprovements: [
        "More detailed processing-state feedback.",
        "Additional automated tests for image formats and edge cases.",
        "Performance profiling across different devices.",
        "Clearer documentation of each tool's processing method."
      ]
    }
  },
  {
    slug: "crossing-flow",
    title: "CROSSING FLOW",
    subtitle: "B2B MARKETING CONSULTING PLATFORM",
    bgColor: "bg-gradient-to-br from-[#0c1626] via-[#102a4e] to-[#0a1220]",
    description: "Built end-to-end from frontend to backend to production deployment—a strategic B2B marketing consulting platform structured around diagnostic discovery, 5 growth pillars, and a serverless lead qualification flow.",
    tags: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "CLOUDFLARE WORKERS", "RESEND"],
    link: "https://crossingflow.com/",
    image: "/crossingflow.png",
    caseStudy: {
      projectType: "End-to-end B2B marketing consulting web platform",
      platforms: "Web (Static Edge + Serverless Backend)",
      categoryLabel: "B2B MARKETING CONSULTING",
      statusLabel: "PRODUCTION · END-TO-END",
      overview: "Crossing Flow is a strategic B2B marketing consulting platform built end-to-end—from UI/UX and responsive frontend engineering to serverless backend integration and production deployment. Designed around the proposition 'Before You Spend More. Know What to Fix.', it guides prospective clients through diagnostic discovery, a 3-phase methodology, and 5 core pillars (Strategy, Marketing, Customers, Systems, and Performance) before leading into a structured 'Talk to Us' consultation flow.",
      problem: "B2B consulting prospects often struggle to diagnose whether growth bottlenecks stem from customer targeting, messaging, channels, or measurement before committing more budget. The platform needed to communicate this diagnostic approach clearly while reliably validating and routing consultation enquiries in production.",
      goals: [
        "Own the entire lifecycle end-to-end: frontend architecture, backend API integration, and production deployment.",
        "Communicate Crossing Flow's 3-phase diagnostic methodology and 5 strategic pillars clearly.",
        "Build a fast, responsive, and accessible multi-page Next.js experience (What We Do, How We Work, About, Talk to Us).",
        "Implement reliable serverless form validation and transactional email delivery.",
        "Configure SEO metadata, analytics, and edge deployment for high availability."
      ],
      coreFeatures: [
        {
          title: "Diagnostic Positioning & 3-Phase Framework",
          description: "Structures the user journey around 'What's happening?', 'What's getting in the way?', and 'What should happen next?' alongside the 5 core pillars: Strategy, Marketing, Customers, Systems, and Performance."
        },
        {
          title: "Multi-Page App Router Architecture",
          description: "Implements dedicated routes for What We Do, How We Work, About, Talk to Us, and legal pages using reusable React components and a consistent design system."
        },
        {
          title: "Serverless Backend & Email Delivery",
          description: "Connects the 'Talk to Us' consultation form to a serverless Cloudflare Workers backend for input validation and transactional email delivery via Resend."
        },
        {
          title: "SEO, Analytics & Edge Deployment",
          description: "Deploys the Next.js frontend as a fast static edge site with structured metadata, Google Analytics integration, and decoupled serverless backend endpoints."
        }
      ],
      challenges: [
        {
          title: "End-to-End Architecture & Decoupled Deployment",
          description: "Delivered the full stack from Next.js static frontend generation to serverless Cloudflare Workers APIs and production DNS/edge deployment, keeping frontend performance fast and backend logic isolated.",
          tag: "Frontend to Deployment"
        },
        {
          title: "Translating Consulting Strategy into Clear UX",
          description: "Structured complex B2B diagnostic concepts—root constraints, 5 strategic pillars, and 2–4 week diagnostic engagements—into scannable, conversion-focused sections across desktop and mobile.",
          tag: "Responsive UI & UX"
        },
        {
          title: "Serverless Form Validation & Delivery",
          description: "Built and integrated the contact workflow with Cloudflare Workers and Resend to handle request validation, spam/error handling, and reliable email delivery without maintaining a traditional server.",
          tag: "Cloudflare Workers & Resend"
        }
      ],
      architecture: "Built end-to-end with Next.js, React, TypeScript, and Tailwind CSS for the frontend, paired with Cloudflare Workers and Resend for serverless backend validation and email delivery. The frontend is statically exported and deployed to the edge for low-latency global delivery.",
      categorizedTech: [
        {
          category: "Frontend & UI",
          skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
        },
        {
          category: "Backend & Serverless",
          skills: ["Cloudflare Workers", "Resend", "Form Validation"]
        },
        {
          category: "Deployment & Analytics",
          skills: ["Static Edge Deployment", "SEO Metadata", "Google Analytics"]
        }
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Resend"],
      outcomeAndLearnings: "Successfully delivered a production B2B consulting platform from initial frontend design through serverless backend integration and live deployment, ensuring fast page loads, clear conversion paths, and dependable lead capture.",
      futureImprovements: [
        "Usability testing and refining conversion calls to action.",
        "Consent-aware conversion event tracking.",
        "Expanding diagnostic interactive assessments."
      ]
    }
  },
  {
    slug: "specifly-technologies",
    title: "SPECIFLY TECHNOLOGIES",
    subtitle: "CCTV, LAPTOPS & IT SOLUTIONS PLATFORM",
    bgColor: "bg-gradient-to-br from-[#071e30] via-[#004c78] to-[#007cba]",
    description: "Built end-to-end from frontend to backend to production deployment—a full-featured web platform for a Rajkot-based CCTV, security, laptop, and computer sales, installation, AMC, and dealer distribution business.",
    tags: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "FULL-STACK", "DEPLOYMENT"],
    link: "https://speciflytechnologies.com/",
    image: "/specifly.png",
    caseStudy: {
      projectType: "End-to-end commercial & distribution web platform",
      platforms: "Web (Responsive & SEO-Optimized)",
      categoryLabel: "IT HARDWARE & SECURITY",
      statusLabel: "PRODUCTION · END-TO-END",
      overview: "Specifly Technologies is a Rajkot-based supplier of CCTV systems, security devices, laptops, and computers—handling retail sales, commercial/residential installations, on-site & walk-in service, Annual Maintenance Contracts (AMC), and dealer distribution across Saurashtra. I built the platform end-to-end, covering UI/UX design, frontend development, backend enquiry/service workflows, SEO optimization, and production deployment.",
      problem: "Specifly serves three distinct customer segments—homes and individuals, retailers/dealers/installers, and commercial project clients—across 24+ brands including EYESERA, FEDUS D2C, and CP Plus. They needed a unified digital presence that clearly routes each audience to the right products, site survey bookings, or trade enquiries.",
      goals: [
        "Deliver the complete project end-to-end: frontend UI, backend enquiry handling, and live production deployment.",
        "Organize offerings into clear sections: Security & CCTV, Laptops & PCs, Projects, Service & AMC, and Dealers.",
        "Showcase key product lines and partner brands (EYESERA, FEDUS D2C, CP Plus, Dell, HP, Lenovo, MSI, and more).",
        "Streamline customer conversion via site survey booking, WhatsApp integration, and direct enquiry forms.",
        "Implement local SEO, OpenGraph metadata, web manifest, and fast image optimization for production."
      ],
      coreFeatures: [
        {
          title: "Segmented Service & Product Architecture",
          description: "Dedicated navigation and sections for Security & CCTV, Laptops & PCs, Installation & Projects, Service & AMC, and Dealers—tailored to retail buyers, resellers, and project clients."
        },
        {
          title: "Brand & Product Showcase",
          description: "Highlights 24+ supported brands with an interactive brand marquee and product previews across surveillance cameras, PoE switches, laptops, desktops, and storage."
        },
        {
          title: "Site Survey & Enquiry Workflows",
          description: "Supports a 4-step service flow (Enquiry → Plan & Quote → Supply & Install → After-Sales Support) with site survey booking, WhatsApp quick-connect, and backend form handling."
        },
        {
          title: "Local SEO & Production Deployment",
          description: "Configured canonical URLs, OpenGraph/Twitter cards, web app manifest, responsive image loading, and full production deployment for regional search visibility in Rajkot and Saurashtra."
        }
      ],
      challenges: [
        {
          title: "End-to-End Ownership from Design to Deployment",
          description: "Handled every layer of the build—frontend component architecture, backend enquiry/form processing, domain/SSL setup, and production deployment—ensuring a cohesive and maintainable live site.",
          tag: "Full-Stack Delivery"
        },
        {
          title: "Serving Multiple Customer Personas Clearly",
          description: "Structured the information hierarchy so homeowners, B2B project builders, and trade dealers can each immediately find relevant rates, services, and contact actions without clutter.",
          tag: "Information Architecture"
        },
        {
          title: "Performance with Rich Product & Brand Media",
          description: "Optimized responsive product imagery, brand logos, and preloaded hero assets with Next.js Image optimization to keep page loads fast on mobile networks.",
          tag: "Performance & SEO"
        }
      ],
      architecture: "Built end-to-end using Next.js, React, TypeScript, and Tailwind CSS with Next.js Image optimization, structured SEO metadata, and backend enquiry handling. Deployed to production with full SSL, manifest, and OpenGraph configuration.",
      categorizedTech: [
        {
          category: "Frontend & UI",
          skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
        },
        {
          category: "Backend & Integrations",
          skills: ["Form & Enquiry Handling", "WhatsApp & Call CTAs", "API Routes"]
        },
        {
          category: "SEO & Deployment",
          skills: ["Production Deployment", "Local SEO", "OpenGraph & Manifest", "Next/Image Optimization"]
        }
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "API Routes", "SEO & OpenGraph", "Production Deployment"],
      outcomeAndLearnings: "Delivered a live, production-ready web platform for Specifly Technologies from scratch—unifying retail, dealer distribution, and commercial CCTV/IT project workflows under a fast, SEO-friendly interface.",
      futureImprovements: [
        "Adding an interactive product catalog filter for dealers and retail customers.",
        "Integrating automated AMC renewal reminders and service ticket tracking."
      ]
    }
  },
  {
    slug: "tattwadraw",
    title: "TATTWADRAW",
    subtitle: "AI-POWERED VISUAL CREATION",
    bgColor: "bg-gradient-to-br from-[#0c2e26] via-[#123d32] to-[#081f19]",
    description: "TattvaDraw is an AI-powered visual creation tool designed to help people turn rough sketches and image inputs into clean 2D visuals, combining an interactive canvas with Google's Gemini API.",
    tags: ["TLDRAW", "GEMINI API", "NEXT.JS", "AI"],
    link: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7334898282994753537",
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7334898282994753537?compact=1",
    image: "/tattwadraw_presentation.jpg",
    caseStudy: {
      categoryLabel: "AI-POWERED VISUAL CREATION",
      statusLabel: "INTERACTIVE AI CANVAS",
      overview: "TattvaDraw is an AI-powered visual creation tool designed to help people turn rough sketches and image inputs into clean 2D visuals, regardless of their drawing skills. Built around an interactive canvas and Google's Gemini API, the application makes visual ideation more accessible by combining a familiar drawing experience with AI-assisted image generation.",
      problem: "Expressing an idea visually can be difficult for people without strong drawing skills. Rough sketches may communicate the basic concept, but transforming them into clean, presentable visuals often requires additional design skills or specialized software. TattvaDraw addresses this challenge by letting users work with sketches or image inputs and use AI to help transform their ideas into more polished visuals.",
      goals: [
        "Make visual creation accessible to users with different drawing skill levels.",
        "Provide an interactive canvas for sketching and working with visual inputs.",
        "Integrate AI-powered image generation into the creative workflow.",
        "Simplify the process of turning rough ideas into clean 2D visuals.",
        "Build an intuitive interface that keeps the focus on creativity rather than technical complexity."
      ],
      coreFeatures: [
        {
          title: "Interactive Drawing Canvas",
          description: "Uses tldraw to provide an interactive canvas where users can create and work with visual ideas."
        },
        {
          title: "AI-Powered Image Generation",
          description: "Integrates Google's Gemini API to process visual inputs and generate AI-assisted image outputs based on the application's workflow."
        },
        {
          title: "Sketch-to-Visual Workflow",
          description: "Connects the canvas-based creative experience with AI image generation, helping users move from an initial sketch or image toward a cleaner visual result."
        },
        {
          title: "Accessible Creative Experience",
          description: "Combines an interactive interface with AI-assisted generation to reduce the drawing skills required to explore and communicate visual ideas."
        }
      ],
      challenges: [
        {
          title: "Integrating AI Image Generation",
          description: "Integrated Google's Gemini API into the application to support AI-powered visual generation, connecting user-provided visual inputs with the image-generation workflow.",
          tag: "Gemini API · AI"
        },
        {
          title: "Connecting Canvas to AI Workflow",
          description: "Used tldraw as the interactive canvas foundation and integrated it into the wider process of preparing visual inputs and presenting generated outputs.",
          tag: "tldraw Canvas"
        },
        {
          title: "Simplifying the User Experience",
          description: "Designed the experience around a straightforward creative workflow, allowing users to focus on their ideas rather than navigating a complicated image-editing process.",
          tag: "UI/UX Workflow"
        },
        {
          title: "Combining Interactive UI with AI Capabilities",
          description: "Brought together a canvas-based frontend and an external AI API within one application, connecting user interactions with AI-assisted visual generation.",
          tag: "Canvas & AI"
        }
      ],
      architecture: "TattvaDraw combines a tldraw-based interactive canvas with Google's Gemini API for AI-powered image generation. The frontend provides the canvas experience and manages user interactions with visual inputs. The application then connects the relevant input to the Gemini API workflow and presents the generated visual output to the user.",
      categorizedTech: [
        {
          category: "Canvas & Frontend",
          skills: ["tldraw", "Next.js", "React", "TypeScript", "Tailwind CSS"]
        },
        {
          category: "AI & Image Generation",
          skills: ["Google Gemini API", "Multimodal AI"]
        }
      ],
      techStack: ["tldraw", "Google Gemini API", "Next.js", "React", "TypeScript", "Tailwind CSS"],
      outcomeAndLearnings: "TattvaDraw demonstrates how an interactive drawing canvas and generative AI can work together to make visual creation more accessible. The project provided practical experience integrating an AI API into a user-facing application and connecting interactive frontend functionality with an AI-powered image-generation workflow.",
      futureImprovements: [
        "Expanding supported visual workflows.",
        "Refining the user experience around generated outputs.",
        "Providing users with more control over how their initial sketches are transformed."
      ]
    }
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  const normalizedSlug = slug.toLowerCase().trim();
  return projectsData.find(
    (p) =>
      p.slug === normalizedSlug ||
      (normalizedSlug === "technofuzn" && p.slug === "technofuzn-web") ||
      (normalizedSlug === "crossingflow" && p.slug === "crossing-flow") ||
      ((normalizedSlug === "specifly" || normalizedSlug === "speciflytechnologies") &&
        p.slug === "specifly-technologies") ||
      (normalizedSlug === "tattwa-draw" && p.slug === "tattwadraw")
  );
}
