import React from "react";
import { Code2 } from "lucide-react";
import { motion } from "framer-motion";

const NavbarLogo = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-2 flex-1 justify-start"
    >
      <Code2 className="text-primary-500" />{" "}
      <span className={`text-lg ml-1 text-primary-500`}>smrTofighi</span>
    </motion.div>
  );
};

export default NavbarLogo;
