import { useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

const certificatesData = [
  {
    image: "/certificate-1.png",
    alt: "Intellipaat Academy Free AWS Certification Course certificate",
  },
  {
    image: "/certificate-2.png",
    alt: "NPTEL IIT Kharagpur Blockchain and its Applications Elite certificate",
  },
  {
    image: "/certificate-3.png",
    alt: "Vityarthi Python Essentials certificate",
  },
  {
    image: "/certificate-4.png",
    alt: "IBM Career Education Program Cyber Security Analyst certificate",
  },
  {
    image: "/certificate-5.png",
    alt: "Vityarthi Fundamentals of AI and ML certificate",
  },
  {
    image: "/certificate-6.png",
    alt: "Vityarthi Programming in Java certificate",
  },
  {
    image: "/certificate-7.png",
    alt: "Cisco Networking Academy Networking Basics certificate",
  },
  {
    image: "/certificate-8.png",
    alt: "AWS Training and Certification AWS Cloud Practitioner Essentials certificate",
  },
];

const getRandomRotation = (index: number) => {
  const angles = [-6, 4, -3, 7, -8, 2, 5, -4];
  return angles[index % angles.length];
};

const cardVariants: Variants = {
  idle: (custom: { i: number; reducedMotion: boolean }) => ({
    x: "0%",
    y: custom.reducedMotion
      ? "0%"
      : ["0%", `${custom.i % 2 === 0 ? -5 : 5}%`, "0%", `${custom.i % 2 === 0 ? 5 : -5}%`, "0%"],
    rotate: custom.reducedMotion
      ? getRandomRotation(custom.i)
      : [
          getRandomRotation(custom.i),
          getRandomRotation(custom.i) + 2,
          getRandomRotation(custom.i) - 2,
          getRandomRotation(custom.i),
        ],
    scale: 1 - custom.i * 0.02,
    opacity: 1 - custom.i * 0.05,
    filter: "blur(0px) brightness(1)",
    zIndex: certificatesData.length - custom.i,
    transition: {
      y: custom.reducedMotion
        ? { duration: 0.2 }
        : { repeat: Infinity, duration: 5 + custom.i * 0.5, ease: "easeInOut" },
      rotate: custom.reducedMotion
        ? { duration: 0.2 }
        : { repeat: Infinity, duration: 6 + custom.i * 0.5, ease: "easeInOut" },
      scale: { type: "spring", stiffness: 200, damping: 20 },
      opacity: { duration: 0.3 },
    },
  }),
  grid: (custom: {
    i: number;
    xOffset: number;
    yOffset: number;
    isHovered: boolean;
    isDimmed: boolean;
    isFanningOut: boolean;
  }) => ({
    x: custom.isHovered ? "0%" : `${custom.xOffset}%`,
    y: custom.isHovered ? "0%" : `${custom.yOffset}%`,
    rotate: 0,
    scale: custom.isHovered ? 2.4 : custom.isDimmed ? 0.9 : 1,
    opacity: 1,
    filter: custom.isDimmed ? "blur(6px) brightness(0.4)" : "blur(0px) brightness(1)",
    zIndex: custom.isHovered ? 50 : 10,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      delay: custom.isFanningOut ? custom.i * 0.02 : 0,
    },
  }),
};

export default function Certifications() {
  const [isFannedOut, setIsFannedOut] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const toggleGrid = () => {
    setIsFannedOut((prev) => {
      if (prev) setHoveredIndex(null);
      return !prev;
    });
  };

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl font-bold text-white mb-4">Certifications</h2>
        <p className="text-zinc-400 max-w-2xl text-lg mx-auto mb-6">
          Click the anti-gravity stack to view all certificates in a grid, and hover or focus any certificate to inspect it.
        </p>
        <button
          type="button"
          aria-expanded={isFannedOut}
          onClick={toggleGrid}
          className="px-4 py-2 rounded-full text-sm font-medium text-white bg-white/10 hover:bg-white/20 active:scale-[0.97] border border-white/15 transition focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 cursor-pointer"
        >
          {isFannedOut ? "Stack Certificates" : "View All Certificates"}
        </button>
      </motion.div>

      <div
        className="relative w-full h-[600px] flex items-center justify-center cursor-pointer"
        onClick={toggleGrid}
        onMouseLeave={() => {
          if (!isFannedOut) setHoveredIndex(null);
        }}
      >
        {/* Certificate Cards */}
        <div className="relative flex items-center justify-center w-full h-full">
          {certificatesData.map((cert, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const xOffset = (col - 1.5) * 110;
            const yOffset = (row - 0.5) * 120;
            const isHovered = hoveredIndex === i;
            const isDimmed = hoveredIndex !== null && hoveredIndex !== i;

            return (
              <motion.button
                key={cert.image}
                type="button"
                tabIndex={isFannedOut ? 0 : -1}
                aria-label={cert.alt}
                className="absolute w-[72px] sm:w-32 md:w-40 lg:w-56 xl:w-64 aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-white cursor-pointer p-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
                style={{ transformOrigin: "center center" }}
                custom={{
                  i,
                  xOffset,
                  yOffset,
                  isHovered,
                  isDimmed,
                  isFanningOut: isFannedOut && hoveredIndex === null,
                  reducedMotion,
                }}
                variants={cardVariants}
                initial="idle"
                animate={isFannedOut ? "grid" : "idle"}
                onMouseEnter={() => {
                  if (isFannedOut) setHoveredIndex(i);
                }}
                onMouseLeave={() => {
                  if (isFannedOut) setHoveredIndex(null);
                }}
                onFocus={() => {
                  if (isFannedOut) setHoveredIndex(i);
                }}
                onBlur={() => {
                  if (isFannedOut) setHoveredIndex(null);
                }}
                onClick={(e) => {
                  if (isFannedOut) {
                    e.stopPropagation();
                    setHoveredIndex((prev) => (prev === i ? null : i));
                  }
                }}
              >
                <img
                  src={cert.image}
                  alt={cert.alt}
                  className="w-full h-full object-contain"
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mt-32 border-t border-white/10 pt-16">
        <h3 className="text-2xl font-bold text-white mb-8 text-center">Other Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50 group-hover:bg-blue-400 transition-colors duration-300" />
            <h4 className="text-xl font-bold text-white mb-2">ZS Campus Beats Tech Challenge</h4>
            <p className="text-zinc-400">Ranked among the <strong className="text-white">Top 100 teams nationwide</strong> in 2026.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50 group-hover:bg-red-400 transition-colors duration-300" />
            <h4 className="text-xl font-bold text-white mb-2">AMD Slingshot Hackathon</h4>
            <p className="text-zinc-400">Reached the <strong className="text-white">Top 10 teams in the state</strong>.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
