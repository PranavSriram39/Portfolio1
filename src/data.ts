import type { Project } from './types';

export const projects: Project[] = [
  {
    title: "Wellness-Fusion",
    description: "A front-end web application integrating AI-driven mental health support and personalized yoga recommendations",
    image: "/wellness-fusion.jpg",
    technologies: ["HTML", "CSS", "JavaScript", "NLP"],
    points: [
      "Developed a front-end  web application integrating AI-driven mental health support for mental wellness and personalized yoga recommendations for physical wellness",
      "Built an interactive chatbot using NLP to provide real-time mental wellness assistance",
      "Integrated an interactive yoga module that suggests asanas based on age and fitness level",
      "Designed a responsive and user-friendly UI ensuring accessibility for users across different age groups"
    ],
    githubUrl: "https://github.com/PranavSriram39/Wellness-Fusion",
    liveUrl: "https://wellness-fusion.vercel.app/"
  },
  {
    title: "Forest Wildfire Detection",
    description: "Developed an AI-powered Forest Wildfire Detection System using Deep Learning and Computer Vision to detect fire in real-time images and videos. Implemented VGG16/VGG19-based models with OpenCV for accurate wildfire classification and fire region detection.",
    image: "/ForestWildfireDetection.jpg",
    technologies: ["Python", "TensorFlow/Keras", "OpenCV", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "CNN (VGG16/VGG19)", "Jupyter Notebook"],
    points: [
      "Developed a Deep Learning-based Forest Wildfire Detection system using Python, TensorFlow, Keras, OpenCV, and CNN architectures for real-time fire detection.",
      "Implemented and compared SVM, VGG16-ReduceNet, and VGG19-ReduceNet models on 39K+ wildfire images from the FLAME dataset.",
      "Performed data preprocessing, normalization, augmentation, and spatial-temporal feature extraction to improve detection accuracy up to ~99%.",
      "Built real-time fire localization and annotation using OpenCV contour detection and bounding-box visualization for images and videos."      
    ],
    githubUrl: "https://github.com/PranavSriram39/Wild-_ForestFire_Detection/"
  },
  {
    title: "StudySphere",
    description: "StudySphere is a full-stack virtual group study platform designed for students, by students, enabling seamless collaboration between institutions, teachers, and learners through interactive learning, assessments, and discussion channels, including private and anonymous study groups.",
    image: "/StudySphere.jpg",
    technologies: ["React.js","Socket","Node.js","Mongo.DB",],
    points: [
      "Designed and developed a full-stack virtual group study platform enabling real-time collaboration between students and teachers with organization-based access, dynamic channel creation (Discord-like), and role-based interactions",
      "Added real-time chat using WebSockets, allowing users to send messages and share files like PDFs, images, and documents using Cloudinary",
      "Created organization-based channels, including general channels for everyone and private groups for focused or anonymous study",
      "Developed assessments, leaderboards, and progress charts so students can track their learning and stay motivated"
    ],
    githubUrl: "https://github.com/PranavSriram39/StudySphere",
    liveUrl: "https://studysphere39.vercel.app/"
  },
   {
     title: "Neural-Route-Simulator",
     description: "Developed a brain-inspired microservice routing simulator that compares traditional and adaptive neuromorphic routing using spike-timing behavior, real-time traffic visualization, and self-learning path optimization to improve latency and throughput in dynamic network environments.",
     image: "/Neural-Route-Simulator.jpg",
     technologies: ["JavaScript","React.js","Data Visualization"],
     points: [
       "Built a neuromorphic microservice routing simulator using React to compare adaptive STDP-based routing against traditional Round Robin load balancing strategies.",
       "Implemented a custom Spike-Timing Dependent Plasticity (STDP) learning algorithm that dynamically reweighted service nodes based on real-time latency feedback and request performance.",
       "Designed a real-time analytics dashboard with live latency/throughput charts, P95 latency tracking, and animated request-flow visualizations for side-by-side routing performance analysis."
     ],
     githubUrl: "https://github.com/PranavSriram39/Neural-Route-Simulator",
     liveUrl: "https://neural-route-simulator.vercel.app/"
   },

   {
    title: "Skincare-Recommendation-System",
    description: "A web application that recommends skincare products based on user skin type and concerns using a machine learning model",
    // image: "",
    technologies: ["React.js", "OpenCv", "Flask", "Python"],
    points: [
      "Uses Computer Vision and CNN models to automatically detect skin tone, skin type, and acne level from a selfie",
      "Ensures proper lighting and single-face detection using face-api.js before capturing the image for better accuracy.",
      "Applies transfer learning (EfficientNet-B0) to classify skin type and acne severity with good accuracy.",
      "Built with React (frontend) and Flask (backend), providing smooth navigation from selfie capture to personalized recommendations."
    ],
    githubUrl: "https://github.com/PranavSriram39/Skincare-Recommendation-System/"
  },

  {
     title: "BigOone",
     description: "",
     // image: "/wellness-fusion.jpg",
     technologies: ["Next.js", "React.js", "Tailwind CSS", "Node.js"],
     points: [
       "Built a modern web application using Next.js with App Router architecture for fast and scalable frontend development.",
       "Implemented responsive UI components with real-time page updates and optimized client-side navigation.",
       "Integrated optimized font loading and performance enhancements using Next.js built-in optimization features.",
       "Structured the project with modular and maintainable components to support scalable feature development."
     ],
     githubUrl: "https://github.com/PranavSriram39/BigOone"
   },
    {
     title: "HealthConnect",
     description: "HealthConnect is a full-stack healthcare platform designed to streamline patient management and clinical decision support through AI-powered assistance. Built with FastAPI and Streamlit, it provides secure authentication, intuitive dashboards, appointment and patient management, and intelligent medical recommendations. The platform combines scalable backend services with an interactive user interface to deliver a seamless healthcare experience for both patients and healthcare providers.",
     image: "/HealthConnect.png",
     technologies: ["ReactJS","Node.js", "Express.js", "MongoDB"],
     points: [
       "Developed a healthcare platform using the MERN stack, integrating doctor appointment booking,symptom analysis, and nutrition tracking into a unified application.",
       "Designed a symptom checker that analyzes user inputs to recommend possible medical conditions, specialist consultations, and next-step actions using a rule-based decision engine.",
       "Implemented secure user authentication, doctor dashboards, appointment management, responsive Reactinterfaces, and location-based emergency services to help users quickly locate nearby hospitals, bloodbanks, and pharmacies, delivering an intuitive and accessible healthcare experience for both patients and doctors.",
      ],
     githubUrl: "https://github.com/PranavSriram39/HealthConnect",
     liveUrl: "https://healthconnect360.vercel.app/"
   },
    {
     title: "DiagnoAI",
     description: "A knowledge graph-driven clinical decision support system that leverages semantic retrieval, large language models (LLMs), and Bayesian reasoning to generate explainable differential diagnoses from patient symptoms. The system converts natural language symptom descriptions into structured clinical evidence, dynamically asks follow-up questions to reduce diagnostic uncertainty, and ranks potential conditions with supporting and missing evidence, providing transparent AI-assisted diagnostic recommendations for healthcare professionals.",
     image: "/DiagnoAI.png",
     technologies: [" Python", "LangGraph", "LangChain", "RAG", "LLMs"],
     points: [
       "Designed an AI-powered clinical decision support platform leveraging Knowledge Graphs, RAG, and LLMs to generate explainable differential diagnoses from patient symptoms.",
       "Built a graph-based medical reasoning engine that models disease–symptom–test relationships and ranks probable conditions through evidence-driven inference.",
       "Implemented an agentic AI workflow using LangGraph and LangChain for symptom collection, knowledge retrieval, diagnostic reasoning, and confidence-based response generation.",
       "Developed a scalable Streamlit + FastAPI application integrating Knowledge Graphs, RAG, and LLMs to deliver real-time explainable differential diagnosis through an intuitive user interface."
      ],
     githubUrl: "https://github.com/PranavSriram39/Differential-Diagnosis"
   }
];

export const skillCategories = {
  languages: [
    {
      
      data:"Java",
      image:"/LOGOS/JAVA.png",
      link:"https://www.oracle.com/java/"
    },
    {
      data:"Python",
      image:"/LOGOS/Python.jpeg",
      link:"https://www.python.org/"
    },
    {
      data:"C",
      image:"/LOGOS/C.png",
      link:"https://en.cppreference.com/w/c"
    },
    {
      data:"SQL",
      image:"/LOGOS/Sql.png",
      link:"https://www.mysql.com/"
    }
  ],
  technologies: [
    {
      data: "HTML",
      image:"/LOGOS/HTML.png",
      link:"https://developer.mozilla.org/en-US/docs/Web/HTML"
    },
    {
      data: "CSS",
      image:"/LOGOS/css.png",
      link:"https://developer.mozilla.org/en-US/docs/Web/CSS"
    },
    {
      data: "JavaScript",
      image:"/LOGOS/JAVAscript.png",
      link:"https://developer.mozilla.org/en-US/docs/Web/JavaScript"
    }
  ],
  tools: [
    {
      data: "Git",
      image:"/LOGOS/git.png",
      link:"https://git-scm.com/"
    },
    {
      data: "GitHub",
      image:"/LOGOS/github.png",
      link:"#"
    },
    {
      data: "VS Code",
      image:"/LOGOS/vs.jpeg",
      link:"https://code.visualstudio.com/"
    },
    {
      data: "Postman",
      image:"/LOGOS/postman.png",
      link:"https://www.postman.com/"
    }
    
  ],
  DataBases: [
    {
      data: "MongoDB",
      image:"/LOGOS/mongodb.png",
      link:"https://www.mongodb.com/"
    },
    {
      data:"MySQL" ,
      image:"/LOGOS/mysql.png",
      link:"https://www.mysql.com/"
    },
    {
      data:"Firebase",
      image:"/LOGOS/firebase.png",
      link:"https://firebase.google.com/"
    }
  ],
  Frameworks: [
    {
      data: "React.js",
      image:"/LOGOS/reactjs.png",
      link:"https://react.dev/"
    },
    {
      data: "Next.js",
      image:"/LOGOS/nextjs.png",
      link:"https://nextjs.org/" 
     },
     {
      data: "Express.js",
      image:"/LOGOS/expressjs.png",
      link:"https://expressjs.com/"
     },
     {
      data:"Node.js",
      image:"/LOGOS/nodejs.jpeg",
      link:"https://nodejs.org/en/"
     },
     {
      data: "FastAPI",
      image:"/LOGOS/fastapi.png",
      link:"https://fastapi.tiangolo.com/"
     }
  ],
  SoftwareEngineering: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Problem Solving",
    "Software Development",
    "Competitive Programming"
  ],
  BackendandAPIs: [
    "REST APIs",
    "Express.js",
    "Node.js",
    "FastAPI",
    "Firebase"
  ],
  AIML: [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "NLP",
    "TensorFlow",
    "LangChain",
    "RAG"
  ],
  CoreCS: [
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "Algorithms",
    "Data Structures"
  ],
  WebDevelopment: [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Next.js"
  ],
  Tools: [
    "Git",
    "GitHub",
    "VS Code",
    "Postman"
  ]
};

export const certifications = [
  {
    title: "Programming Essentials in Python",
    issuer: "CISCO",
    link: "https://drive.google.com/file/d/1Pi4c8C5V7NsrQMIjPq59O1w9uV-ILuK2/view?usp=sharing",
    logo: "/cisco-logo.png"
  },
  {
    title: "Programming  in JAVA",
    issuer: "INFOSYS",
    link: "https://drive.google.com/file/d/13UwkrtyIRfaM5e7kAQAODIu1vhAJBKpD/view?usp=sharing",
    logo: "/infosys-logo-png.png"
  },
  {
    title: "Basics of Networking",
    issuer: "CISCO",
    link: "https://drive.google.com/file/d/1KmS59dHP5MiIKNxWTzar8RhFealF94z9/view?usp=sharing",
    logo: "/cisco-logo.png" 
  },
  {
    title: "Python for Data Science",
    issuer: "IBM",
    link: "https://drive.google.com/file/d/1ebn6NNp4DhrMgY-vDx5NRai2TNuV1o-X/view?usp=sharing",
    logo: "/ibm-logo.png"
  },
  {
    title: "Software Engineering Job Simulation",
    issuer: "J.P. Morgan Chase & Co",
    link: "https://drive.google.com/file/d/1GPzMi_bY_TozbKsYm773afIkyTWPdePJ/view?usp=sharing",
    logo: "/jpmc-logo.png"
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "CISCO",
    link: "https://drive.google.com/file/d/1qMU0bst_-MrlvhqBRsFmQif6YgqT3I9k/view?usp=drive_link",
    logo: "/cisco-logo.png"
  },
  {
    title: "CCNA Introduction to Networks",
    issuer: "CISCO",
    link: "https://drive.google.com/file/d/1D9Yvfq-L-9xws9mWJ0_2-gtzGWinHqn5/view?usp=drive_link",
    logo: "/cisco-logo.png"
  },
  {
    title: "CCNA Switching, Routing and Wireless Essentials",
    issuer: "CISCO",
    link: "https://drive.google.com/file/d/1sXmHvJ0eMxui8F1jWqCMfZCCkJpdE7eJ/view?usp=drive_link",
    logo: "/cisco-logo.png"
  },
  {
    title: "CCNA Enterprise Networking, Security and Automation",
    issuer: "CISCO",
    link: "https://drive.google.com/file/d/1kPlfMCRQYEAHN1Y80hx9eGKuABP6H5hH/view?usp=drive_link",
    logo: "/cisco-logo.png"
  },
  {
    title: "AI Skills",
    issuer: "MICROSOFT & EY",
    link: "https://drive.google.com/file/d/18XOU1m-rgeuMwAxTLi4YrntXjI8u0VEP/view?usp=sharing",
    logo: "/microsoft-com-logo.png"
  },
  {
    title: "Micro-Certification",
    issuer: "SERVICENOW",
    link: "https://drive.google.com/file/d/1z29T53hLPeB5D5fceJoE8xJTUBwvDihd/view?usp=sharing",
    logo: "/servicenow-com-logo.png"
  }  
];

export const experience = [];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "CMR Institute of Technology",
    period: "September,2023 – June,2027",
    grade: "CGPA: 7.70",
    logo: "/cmrit-logo.png"
  },
  {
    degree: "Intermediate",
    institution: "SR Junior College",
    period: "July,2020 - June,2022",
    grade: "Percentage: 85.10%",
    logo: "/sr-college-logo.png"
  }
  // {
  //   degree: "SSC",
  //   institution: "Holy Mary's High School",
  //   period: "June,2019 – June,2020",
  //   grade: "CGPA: 9.80",
  //   logo: "/HMHS-logo.png"
  // }
];

export const publications = [];

// export const experience = [
//    {
//     title:"Software Development Intern",
//     organization: "Pragament Tech Solutions Pvt Ltd",
//     period: "April,2025-July,2025",
//     description: "Built a scalable web application using Flask and MongoDB. Collaborated with team members in an agile environment,participating in regular planning and execution of tasks."
//   },
//   {
//     title: "Event Manager",
//     organization: "Data Science Visionary Hub BVRIT",
//     period: "2022 - Present",
//     description: "Led the coordination and execution of various technical events, including workshops and seminars, attracting participation from diverse groups of enthusiasts and professionals"
//   }
 
// ];