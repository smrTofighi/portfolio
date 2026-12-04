import { containerVariants } from "../../../../../../utils/Helper";
import DesktopJobTitle from "./components/DesktopJobTitle";
import DesktopHeroTitle from "./components/DesktopHeroTitle";
import DesktopIntroText from "./components/DesktopIntroText";
import { motion } from "framer-motion";
import DesktopCatButtons from "./components/DesktopCatButtons";
import DesktopSocialLinks from "./components/DesktopSocialLinks";
import { ButtonsProps, HeroDictionary } from "@/utils/types";

interface LeftColumnProps {
  scrollToSection: (sectionId: string) => void;
  dict: HeroDictionary;
}

const LeftColumn = ({ scrollToSection, dict }: LeftColumnProps) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="text-start"
    >
      <DesktopJobTitle title={dict.jobTitle} />
      <DesktopHeroTitle
        title={dict.title1}
        title2={dict.title2}
        subTitle={dict.title3}
      />
      <DesktopIntroText intro={dict.intro} />

      <DesktopCatButtons
        scrollToSection={scrollToSection}
        btnWork={dict.btnWork}
        btnContact={dict.btnContact}
      />

      <DesktopSocialLinks />
    </motion.div>
  );
};

export default LeftColumn;
