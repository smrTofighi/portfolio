import { SiDart, SiFirebase, SiFlutter } from "react-icons/si";
import { TbBlocks, TbRocket } from "react-icons/tb";
import { Project } from "./data";
import { BiCube } from "react-icons/bi";

export const PROJECTS: Project[] = [
  {
    id: "rent_app_flutter", // آیدی پروژه جدید
    image: "/images/rent-app-cover.png", // عکس کاور را بعدا اینجا تنظیم کن
    type: "Mobile",
    status: "Production",
    techStack: {
      frontend: [
        { name: "Flutter", icon: SiFlutter },
        { name: "Dart", icon: SiDart },
      ],
      stateManagement: { name: "GetX", icon: TbRocket },
      backend: [{ name: "Firebase", icon: SiFirebase }],
    },
    links: { github: "https://github.com/smrTofighi/rent_app_flutter" },
    featured: true,
  },
  {
    id: "spotify_app_flutter",
    image: "/images/spotify_app_cover.jpg",
    type: "Mobile",
    status: "Practice", // اگر پروژه تجاری نیست، Practice بگذار که کارفرما بداند دمو است
    techStack: {
      frontend: [
        { name: "Flutter", icon: SiFlutter },
        { name: "Dart", icon: SiDart },
      ],
      stateManagement: { name: "Bloc", icon: BiCube }, // یا TbBlocks
      backend: [{ name: "Firebase", icon: SiFirebase }],
    },
    links: { github: "https://github.com/smrTofighi/spotify_flutter_app" },
    featured: true,
  },
  // پروژه‌های بعدی را هم در آینده به همین فرمت اینجا اضافه می‌کنیم
];
