import { motion } from "framer-motion";

export default function Button3D({ children, className = "", ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.045, y: -2 }}
      whileTap={{ scale: .97 }}
      className={`rounded-md border border-cyan/50 bg-gradient-to-br from-cyan/25 via-cosmic/30 to-nebula/25 px-5 py-3 font-orbitron text-sm font-bold uppercase tracking-normal text-starlight shadow-neon transition focus:outline-none focus:ring-2 focus:ring-cyan ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
