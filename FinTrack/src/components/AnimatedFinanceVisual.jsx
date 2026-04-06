import { motion } from "framer-motion";

const AnimatedFinanceVisual = () => {
  return (
    <div className="absolute inset-0 flex justify-center items-center pointer-events-none">

      {/* Outer rotating ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "linear",
        }}
        className="w-[400px] h-[400px] rounded-full border border-accent/20"
      />

      {/* Inner glowing orb */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
        className="absolute w-40 h-40 bg-accent rounded-full blur-3xl opacity-30"
      />

      {/* Rotating gradient circle */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          repeat: Infinity,
          duration: 30,
          ease: "linear",
        }}
        className="absolute w-[250px] h-[250px] rounded-full 
        bg-gradient-to-r from-accent via-blue-500 to-purple-500 opacity-20 blur-2xl"
      />

    </div>
  );
};

export default AnimatedFinanceVisual;