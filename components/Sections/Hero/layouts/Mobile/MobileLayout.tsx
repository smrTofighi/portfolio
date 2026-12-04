import { containerVariants } from "../../../../../utils/Helper";
import { motion } from "framer-motion";
import MobileProfileImage from "./components/MobileProfileImage";
import MobileJobTitile from "./components/MobileJobTitile";
import MobileHeroTitle from "./components/MobileHeroTitle";
import MobileIntroText from "./components/MobileIntroText";
import MobileCatButtons from "./components/MobileCatButtons";
import MobileSocialLinks from "./components/MobileSocialLinks";
import MobileTechStack from "./components/MobileTechStack";
import { HeroDictionary } from "@/utils/types";

interface MobileLayoutProps {
  scrollToSection: (sectionId: string) => void;
  dict: HeroDictionary;
}

const MobileLayout = ({ scrollToSection, dict }: MobileLayoutProps) => {
  return (
    <div className="block lg:hidden">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="text-center"
      >
        {/* Profile image - Mobile */}
        <MobileProfileImage />
        {/* Content - Mobile */}
        <MobileJobTitile title={dict.jobTitle} />
        <MobileHeroTitle
          title1={dict.title1}
          title2={dict.title2}
          title3={dict.title3}
        />
        <MobileIntroText intro={dict.intro} />

        <MobileCatButtons
          scrollToSection={scrollToSection}
          btnWork={dict.btnWork}
          btnContact={dict.btnContact}
        />

        <MobileSocialLinks />

        <MobileTechStack />
      </motion.div>
    </div>
  );
};

export default MobileLayout;
