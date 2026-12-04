import { HeroDictionary } from "@/utils/types";
import LeftColumn from "./LeftColumn/LeftColumn";
import RightColumn from "./RightColumn/RightColumn";

interface DesktopLayoutProps {
  scrollToSection: (sectionId: string) => void;
  dict: HeroDictionary;
}
const DesktopLayout = ({ scrollToSection, dict }: DesktopLayoutProps) => {
  return (
    <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
      <LeftColumn scrollToSection={scrollToSection} dict={dict} />
      <RightColumn />
    </div>
  );
};

export default DesktopLayout;
