import { IconType } from "react-icons";

export interface ButtonsProps {
  scrollToSection: (sectionId: string) => void;
}

export interface HeroDictionary {
  jobTitle: string;
  title1: string;
  title2: string;
  title3: string;
  intro: string;
  btnWork: string;
  btnContact: string;
}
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
    packages?: TechItem[]; // اضافه شدن packages
  };
  links: {
    github?: string;
    live?: string;
    download?: string;
    video?: string; // اضافه شدن video
    market?: string; // اضافه شدن market
  };
  featured: boolean;
}

// تایپ‌های مربوط به اسکیلز
export interface Skill {
  name: string;
  level: number;
  color: string;
  textColor: string;
  icon: IconType;
}

export interface SkillCategory {
  title: string;
  icon: any;
  description: string;
  skills: Skill[];
}