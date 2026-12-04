import {
  Code2,
  Code,
  GraduationCap,
  Briefcase,
  Database,
  Server,
  Cloud,
  Mail,
  MapPin,
  Phone,
  Settings,
    Smartphone,
  Monitor,
} from "lucide-react";

// ایمپورت آیکون‌های تکنولوژی از react-icons
import {
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiDart,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiMysql,
  SiAppwrite,
  SiSupabase,
  SiFirebase,
  SiDocker,
  SiGit,
} from "react-icons/si";
import { IconType } from "react-icons";
import { SiNodedotjs, SiRedux } from "react-icons/si";


import { BiCube, BiPlug, BiCoinStack } from "react-icons/bi"; // مکعب (Bloc)، دوشاخه (Provider)، دیتابیس لوکال (Hive)
import { MdWaves, MdApi } from "react-icons/md"; // امواج (Riverpod) و API
import { TbRocket } from "react-icons/tb"; // موشک برای نشان دادن سرعت GetX
import { FaInfinity } from "react-icons/fa6"; // علامت بی‌نهایت برای CI/CD

import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiInstagram,
  FiSend,
} from "react-icons/fi";

export const SKILLS_CATEGORY = [
  {
    title: "Frontend & Mobile",
    icon: Code2,
    description: "Building responsive web & mobile applications",
    skills: [
      {
        name: "Flutter",
        level: 90,
        color: "bg-blue-500",
        textColor: "text-blue-500",
        icon: SiFlutter,
      },

      {
        name: "React JS",
        level: 75,
        color: "bg-cyan-500",
        textColor: "text-cyan-500",
        icon: SiReact,
      },
      {
        name: "Next JS",
        level: 10,
        color: "bg-slate-500",
        textColor: "text-slate-500",
        icon: SiNextdotjs,
      },
      {
        name: "Tailwind CSS",
        level: 65,
        color: "bg-indigo-500",
        textColor: "text-indigo-500",
        icon: SiTailwindcss,
      },
    ],
  },
  {
    title: "Programming Languages",
    icon: Code,
    description: "Languages I use for development",
    skills: [
      {
        name: "Dart",
        level: 90,
        color: "bg-blue-500",
        textColor: "text-blue-500",
        icon: SiDart,
      },
      {
        name: "JavaScript",
        level: 75,
        color: "bg-yellow-400",
        textColor: "text-yellow-400",
        icon: SiJavascript,
      },
      {
        name: "TypeScript",
        level: 50,
        color: "bg-blue-700",
        textColor: "text-blue-700",
        icon: SiTypescript,
      },
      {
        name: "Python",
        level: 60,
        color: "bg-green-500",
        textColor: "text-green-500",
        icon: SiPython,
      },
    ],
  },
  {
    title: "Flutter State Management",
    icon: Settings,
    description: "Mastering various state management approaches in Flutter",
    skills: [
      {
        name: "GetX",
        level: 85,
        color: "bg-purple-500",
        textColor: "text-purple-500",
        icon: TbRocket,
      },
      {
        name: "Bloc",
        level: 70,
        color: "bg-cyan-500",
        textColor: "text-cyan-500",
        icon: BiCube,
      },
      {
        name: "Riverpod",
        level: 35,
        color: "bg-blue-500",
        textColor: "text-blue-500",
        icon: MdWaves,
      },
      {
        name: "Provider",
        level: 35,
        color: "bg-yellow-500",
        textColor: "text-yellow-500",
        icon: BiPlug,
      },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description: "Creating scalable backend services",
    skills: [
      {
        name: "Express.js",
        level: 80,
        color: "bg-green-700",
        textColor: "text-green-700",
        icon: SiExpress,
      },
      {
        name: "Nest.js",
        level: 10,
        color: "bg-yellow-600",
        textColor: "text-yellow-600",
        icon: SiNestjs,
      },
      {
        name: "REST API",
        level: 90,
        color: "bg-rose-500",
        textColor: "text-rose-500",
        icon: MdApi,
      },
      // {
      //   name: "Socket IO",
      //   level: 35,
      //   color: "bg-red-500",
      //   textColor: "text-red-500",
      //   icon: SiSocketdotio,
      // },
    ],
  },
  {
    title: "Database",
    icon: Database,
    description: "Managing structured and unstructured data",
    skills: [
      {
        name: "MongoDB",
        level: 85,
        color: "bg-green-500",
        textColor: "text-green-500",
        icon: SiMongodb,
      },
      {
        name: "SQL (Basics)",
        level: 60,
        color: "bg-blue-500",
        textColor: "text-blue-500",
        icon: SiMysql,
      },
      {
        name: "HIVE (NoSQL - Flutter)",
        level: 75,
        color: "bg-violet-500",
        textColor: "text-violet-500",
        icon: BiCoinStack,
      },
    ],
  },
  {
    title: "Backend-as-a-Service (BaaS)",
    icon: Server,
    description: "Integrating cloud-based backend platforms",
    skills: [
      {
        name: "Appwrite",
        level: 80,
        color: "bg-pink-600",
        textColor: "text-pink-600",
        icon: SiAppwrite,
      },
      {
        name: "Supabase",
        level: 75,
        color: "bg-green-500",
        textColor: "text-green-500",
        icon: SiSupabase,
      },
      {
        name: "Firebase",
        level: 70,
        color: "bg-orange-500",
        textColor: "text-orange-500",
        icon: SiFirebase,
      },
    ],
  },
  {
    title: "DevOps",
    icon: Cloud,
    description: "Deploying and scaling applications",
    skills: [
      {
        name: "Docker",
        level: 30,
        color: "bg-blue-600",
        textColor: "text-blue-600",
        icon: SiDocker,
      },
      {
        name: "Git",
        level: 80,
        color: "bg-orange-700",
        textColor: "text-orange-700",
        icon: SiGit,
      },
      {
        name: "CI/CD",
        level: 10,
        color: "bg-purple-600",
        textColor: "text-purple-600",
        icon: FaInfinity,
      },
    ],
  },
];

export const STATS = [
  { number: "5+", label: "Projects Completed" },
  { number: "3+", label: "Years Experience" },
  { number: "20+", label: "Technologies" },
  { number: "100%", label: "Client Satisfaction" },
];
export interface TechItem {
  name: string;
  icon: IconType;
}
export type ProjectType = "Mobile" | "Web" | "FullStack";
export type ProjectStatus = "Production" | "Practice";
export interface Project {
  id: string;
  image: string;
  type: ProjectType;
  status: ProjectStatus;
  techStack: {
    frontend: TechItem[];
    stateManagement?: TechItem;
    backend?: TechItem[];
  };
  links: {
    github?: string;
    live?: string;
    download?: string;
  };
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "mamadoseyn_web",
    image: "/images/project-2.jpg",
    type: "FullStack",
    status: "Production",
    techStack: {
      frontend: [
        { name: "React", icon: SiReact },
        { name: "Tailwind CSS", icon: SiTailwindcss },
      ],
      stateManagement: { name: "Redux", icon: SiRedux },
      backend: [
        { name: "Node.js", icon: SiNodedotjs },
        { name: "Express", icon: SiExpress },
        { name: "MongoDB", icon: SiMongodb },
      ],
    },
    links: { live: "https://mamadoseyn.ir" },
    featured: true,
  },
  {
    id: "nakhil_app",
    image: "/images/project-2.jpg",
    type: "Mobile",
    status: "Production",
    techStack: {
      frontend: [
        { name: "Flutter", icon: SiFlutter },
        { name: "Dart", icon: SiDart },
      ],
      stateManagement: { name: "GetX", icon: TbRocket },
      backend: [{ name: "REST API", icon: MdApi }],
    },
    links: { download: "#" },
    featured: true,
  },
  {
    id: "todo_infinity",
    image: "/images/project-2.jpg",
    type: "Mobile",
    status: "Practice",
    techStack: {
      frontend: [{ name: "Flutter", icon: SiFlutter }],
      stateManagement: { name: "GetX", icon: TbRocket },
      backend: [{ name: "Appwrite", icon: SiAppwrite }],
    },
    links: { github: "https://github.com/smrTofighi/todo_infinity_app" },
    featured: true,
  },
  {
    id: "task_management",
    image: "/images/project-1.jpg",
    type: "FullStack",
    status: "Practice",
    techStack: {
      frontend: [
        { name: "React", icon: SiReact },
        { name: "Tailwind CSS", icon: SiTailwindcss },
      ],
      backend: [{ name: "Node.js", icon: SiNodedotjs }],
    },
    links: { github: "https://github.com/smrTofighi/task_management_web" },
    featured: false,
  },
  {
    id: "spotify_clone",
    image: "/images/project-3.jpg",
    type: "Mobile",
    status: "Practice",
    techStack: {
      frontend: [{ name: "Flutter", icon: SiFlutter }],
      stateManagement: { name: "Bloc", icon: BiCube },
      backend: [{ name: "Firebase", icon: SiFirebase }],
    },
    links: { github: "https://github.com/smrTofighi/spotify_flutter_app" },
    featured: false,
  },
  {
    id: "blog_web",
    image: "/images/project-4.jpg",
    type: "FullStack",
    status: "Practice",
    techStack: {
      frontend: [
        { name: "React", icon: SiReact },
        { name: "Tailwind CSS", icon: SiTailwindcss },
      ],
      backend: [
        { name: "Node.js", icon: SiNodedotjs },
        { name: "MongoDB", icon: SiMongodb },
      ],
    },
    links: { github: "https://github.com/smrTofighi/blog_web_react" },
    featured: false,
  },
];


export const PASSIONS = [
  { icon: Smartphone, color: "text-purple-500", bg: "bg-purple-500/10" },
  { icon: Monitor, color: "text-blue-500", bg: "bg-blue-500/10" },
  { icon: Database, color: "text-emerald-500", bg: "bg-emerald-500/10" },
];

export const JOURNEY_STEPS = [
  { icon: Briefcase, color: "bg-purple-500" },
  { icon: Code, color: "bg-blue-500" },
  { icon: GraduationCap, color: "bg-emerald-500" },
];

export const SOCIAL_LINKS = [
  {
    name: "Github",
    icon: FiGithub,
    url: "https://github.com/smrTofighi",
    color: "hover:text-gray-400",
    bgColor: "hover:bg-gray-800",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    url: "https://linkedin.com/in/smrTofighi",
    color: "hover:text-blue-400",
    bgColor: "hover:bg-blue-500/10",
  },
  {
    name: "Twitter",
    icon: FiTwitter,
    url: "https://twitter.com/smrTofighi",
    color: "hover:text-sky-400",
    bgColor: "hover:bg-sky-500/10",
  },
  {
    name: "Instagram",
    icon: FiInstagram, // مطمئن شو این آیکون وارد شده باشه
    url: "https://instagram.com/smrTofighi",
    color: "hover:text-pink-400",
    bgColor: "hover:bg-pink-500/10",
  },
  {
    name: "Telegram",
    icon: FiSend, // اگر آیکون تلگرام ندارید، می‌تونید اینو یا هر آیکون مناسب بذارید
    url: "https://t.me/VornaCode",
    color: "hover:text-cyan-400",
    bgColor: "hover:bg-cyan-500/10",
  },
];
export const CONTACT_INFO = [
  {
    icon: MapPin,
    key: "location",
  },
  {
    icon: Mail,
    key: "email",
  },
  {
    icon: Phone,
    key: "phone",
  },
];

export const MY_SKILLS = [
  {
    id: 1,
    title: "REACT",
    icon: SiReact,
    logo: "/icons/react.svg",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "NEXT.JS",
    icon: SiNextdotjs,
    logo: "/icons/nextjs.svg",
    color: "bg-gray-900",
  },
  {
    id: 3,
    title: "NEST.JS",
    icon: SiNestjs,
    logo: "/icons/nestjs.svg",
    color: "bg-red-500",
  },
  {
    id: 4,
    title: "FLUTTER",
    icon: SiFlutter,
    logo: "/icons/flutter.svg",
    color: "bg-cyan-500",
  },
];


