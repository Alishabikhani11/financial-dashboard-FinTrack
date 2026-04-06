


import { motion } from "framer-motion";

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 15,
    },
  },
};

const SummaryCard = ({ title, amount, icon, gradient }) => {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        scale: 1.05,
        y: -8,
        rotateX: 4,
        rotateY: -4,
      }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      style={{ transformStyle: "preserve-3d" }}
      className="relative group rounded-2xl p-[1px]"
    >
      {/* 🔥 Outer Glow */}
      <div
        className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-r ${gradient}
        opacity-40 blur-xl group-hover:opacity-90 transition-all duration-500`}
      />

      {/* 🌈 Gradient Border */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${gradient}
        opacity-60 group-hover:opacity-100 transition duration-300`}
      />

      {/* 🧊 Card Content */}
      <div className="relative rounded-2xl bg-[#0b0f19]/90 backdrop-blur-xl p-6 h-[160px] flex flex-col justify-between border border-white/10 overflow-hidden">
        
        {/* 🌑 Top Highlight Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-40" />

        {/* ✨ Shine Sweep */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
          <div className="absolute -left-1/2 top-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        </div>

        {/* 🔝 Top Row */}
        <div className="relative z-10 flex justify-between items-center">
          <p className="text-lg text-white/90 font-bold tracking-wide">
            {title}
          </p>

          {/* 🎯 Icon Box */}
          <div
            className={`w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br ${gradient}`}
          >
            <span className="text-white text-lg">{icon}</span>
          </div>
        </div>

        {/* 💰 Amount */}
        <h2 className="relative z-10 text-3xl md:text-4xl font-bold text-white">
          ₹ {amount}
        </h2>
      </div>
    </motion.div>
  );
};

export default SummaryCard;