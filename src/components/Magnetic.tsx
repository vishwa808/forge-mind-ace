import { useState } from "react";
import { motion } from "framer-motion";

const Magnetic = ({ children, ...props }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      {...props}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
      className="transition-transform duration-200"
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;