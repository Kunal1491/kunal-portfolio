export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  designation: string;
  location: string;
  duration: string;
  isCurrent?: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface PortfolioData {
  identity: {
    name: string;
    brandLabel: string;
    title: string;
    experienceYears: string;
    locationShort: string;
    locationFull: string;
    availabilityLabel: string;
    primaryTechnologies: string[];
    targetRoles: string[];
  };
  navigation: NavItem[];
  hero: {
    headline: string;
    supportingIntro: string;
    description: string;
    highlights: string[];
  };
  about: {
    heading: string;
    paragraphs: string[];
    pillars: {
      title: string;
      detail: string;
    }[];
  };
  skills: {
    heading: string;
    subheading: string;
    groups: SkillGroup[];
  };
  experience: {
    heading: string;
    subheading: string;
    items: ExperienceItem[];
  };
  education: {
    heading: string;
    items: EducationItem[];
  };
  contact: {
    heading: string;
    supportingText: string;
    linkedinUrl: string;
    /**
     * Add your professional email address here when ready (e.g. "kunal@yourdomain.com").
     * Leave empty ("") to keep it hidden until configured.
     */
    email: string;
    /**
     * Add your GitHub profile URL here when ready (e.g. "https://github.com/username").
     * Leave empty ("") to keep it hidden until configured.
     */
    githubUrl: string;
  };
}

export const portfolioData: PortfolioData = {
  identity: {
    name: "Kunal Nikam",
    brandLabel: "KUNAL NIKAM",
    title: "Senior Mobile Application Developer",
    experienceYears: "7+ years",
    locationShort: "Nashik, India",
    locationFull: "Nashik, Maharashtra, India",
    availabilityLabel: "Open to Senior Mobile & International Remote Roles",
    primaryTechnologies: [
      "React Native",
      "Flutter",
      "JavaScript",
      "TypeScript",
      "Dart",
      "Java",
    ],
    targetRoles: [
      "Senior React Native Developer",
      "Senior Flutter Developer",
      "Senior Mobile Application Developer",
      "Mobile Software Engineer",
      "International Remote Opportunities",
    ],
  },
  navigation: [
    { id: "home", label: "Home", href: "/#home" },
    { id: "about", label: "About", href: "/#about" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],
  hero: {
    headline: "Building Mobile Experiences That Solve Real-World Problems.",
    supportingIntro:
      "I'm Kunal Nikam, a Senior Mobile Application Developer with 7+ years of experience building cross-platform applications using React Native and Flutter.",
    description:
      "From healthcare platforms to automotive solutions, I build reliable, scalable and user-focused mobile applications.",
    highlights: ["React Native", "Flutter", "Android & iOS"],
  },
  about: {
    heading: "A Little About Me",
    paragraphs: [
      "With over 7 years of hands-on experience in mobile application development, I specialize in engineering production-grade Android and iOS applications using React Native and Flutter, alongside a strong foundation in native Android development with Java.",
      "Across healthcare platforms, automotive reconditioning workflows, and roadside fleet operations, I have partnered on real-world business applications that demand dependable performance, thoughtful user interfaces, and seamless third-party API and backend integrations.",
      "My focus is consistently on writing clean, maintainable code and delivering reliable mobile solutions that serve both end users in the field and the business systems they depend on.",
    ],
    pillars: [
      {
        title: "Cross-Platform Craft",
        detail:
          "Production Android and iOS delivery with React Native, Expo, and Flutter.",
      },
      {
        title: "Backend & API Integration",
        detail:
          "Connecting mobile workflows with REST APIs, Firebase, Node.js, Supabase, and enterprise platforms.",
      },
      {
        title: "Real-World Reliability",
        detail:
          "Focused on maintainable architecture, offline resilience, and intuitive mobile UX.",
      },
    ],
  },
  skills: {
    heading: "Technical Skills",
    subheading:
      "Core languages, cross-platform frameworks, backend services, and daily engineering tools used to ship Android and iOS applications.",
    groups: [
      {
        id: "languages",
        title: "Programming Languages",
        subtitle: "Core application & platform languages",
        items: ["JavaScript", "TypeScript", "Dart", "Java"],
      },
      {
        id: "frameworks",
        title: "Frameworks and Libraries",
        subtitle: "Cross-platform mobile ecosystems",
        items: ["React Native", "Expo", "Flutter"],
      },
      {
        id: "backend",
        title: "Backend and APIs",
        subtitle: "Data sync, services & integrations",
        items: ["REST APIs", "Firebase", "Node.js", "Supabase"],
      },
      {
        id: "tools",
        title: "Development Tools",
        subtitle: "IDEs, build environments & version control",
        items: [
          "Android Studio",
          "Xcode",
          "Visual Studio Code",
          "Git",
          "GitHub",
        ],
      },
    ],
  },
  experience: {
    heading: "Professional Experience",
    subheading:
      "Seven-plus years of progressive mobile software engineering across native Android, React Native, and Flutter.",
    items: [
      {
        id: "aress-software",
        company: "Aress Software",
        designation: "Sr. Software Engineer",
        location: "Nashik, India",
        duration: "August 2021 – Present",
        isCurrent: true,
        description:
          "Working on React Native and Flutter mobile application projects, contributing to cross-platform application development, feature implementation, and application maintenance.",
      },
      {
        id: "appzia-technologies",
        company: "Appzia Technologies",
        designation: "Mobile Application Developer",
        location: "Pune, India",
        duration: "November 2019 – March 2021",
        description:
          "Worked on mobile application development, building application features, implementing user interfaces, and contributing to application maintenance.",
      },
      {
        id: "nullplex-software",
        company: "Nullplex Software Private Limited",
        designation: "Android Developer",
        location: "Nashik, India",
        duration: "April 2017 – November 2021",
        description:
          "Worked on native Android application development, building application features and implementing mobile functionality.",
      },
    ],
  },
  education: {
    heading: "Education",
    items: [
      {
        id: "mca",
        degree: "Master of Computer Applications (MCA)",
        institution: "MET BKC IOE, Nashik",
        year: "2015",
      },
      {
        id: "bca",
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "BYK College of Commerce, Nashik",
        year: "2011",
      },
    ],
  },
  contact: {
    heading: "Let's Build Something Meaningful.",
    supportingText:
      "I'm always interested in connecting with people, exploring challenging opportunities, and building impactful mobile applications.",
    linkedinUrl: "https://www.linkedin.com/in/kunal-nikam-bbab8739/",
    email: "",
    githubUrl: "",
  },
};
