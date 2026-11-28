import { useEffect, useRef, useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { AnimatePresence, motion, useInView, useReducedMotion, type Easing, type Variants } from 'framer-motion';
import { RotateCw, Sparkles } from 'lucide-react';

interface TradingCard {
  id: string;
  rarity: string;
  emoji: string;
  title: string;
  badge: string;
  achievement: string;
  tagline: string;
  accentGradient: string;
  borderIdle: string;
  borderActive: string;
  badgeClasses: string;
  medallionClasses: string;
  glowBoxShadow: string;
  conicColors: string;
  ballColor: string;
  ballGlow: string;
  glareColor: string;
}

const cards: TradingCard[] = [
  {
    id: '#001',
    rarity: 'LEGENDARY',
    emoji: '🏆',
    title: 'ZS Campus Beats',
    badge: 'Top 100 • India',
    achievement:
      'Ranked among the Top 100 teams nationwide in the 2026 ZS Campus Beats Tech Challenge.',
    tagline: 'National-scale problem solving under pressure.',
    accentGradient: 'from-sky-500/25 via-blue-500/10 to-transparent',
    borderIdle: 'border-white/10',
    borderActive: 'border-sky-400/80',
    badgeClasses: 'bg-sky-500/15 text-sky-300 border-sky-400/35',
    medallionClasses: 'from-sky-500/25 to-blue-500/10 border-sky-400/30',
    glowBoxShadow: '0 0 45px -4px rgba(56, 189, 248, 0.55), 0 0 18px rgba(56, 189, 248, 0.35)',
    conicColors: 'from 0deg, #0ea5e9, #38bdf8, #bae6fd, #0ea5e9',
    ballColor: '#38bdf8',
    ballGlow: '0 0 20px 6px rgba(56, 189, 248, 0.85)',
    glareColor: '#38bdf8',
  },
  {
    id: '#002',
    rarity: 'EPIC',
    emoji: '🚀',
    title: 'AMD Slingshot Hackathon',
    badge: 'Top 10 • State',
    achievement:
      'Reached the Top 10 teams in the state at the AMD Slingshot Hackathon.',
    tagline: 'Rapid prototyping from zero to demo.',
    accentGradient: 'from-rose-500/25 via-red-500/10 to-transparent',
    borderIdle: 'border-white/10',
    borderActive: 'border-rose-400/80',
    badgeClasses: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
    medallionClasses: 'from-rose-500/25 to-red-500/10 border-rose-400/30',
    glowBoxShadow: '0 0 45px -4px rgba(244, 63, 94, 0.55), 0 0 18px rgba(251, 113, 133, 0.35)',
    conicColors: 'from 0deg, #f43f5e, #fb7185, #fecdd3, #f43f5e',
    ballColor: '#fb7185',
    ballGlow: '0 0 20px 6px rgba(251, 113, 133, 0.85)',
    glareColor: '#fb7185',
  },
  {
    id: '#003',
    rarity: 'LEGENDARY',
    emoji: '🏋️',
    title: 'Weightlifting Competition',
    badge: '2nd • Heavyweight',
    achievement:
      'Secured 2nd position in the Heavyweight Category at the college weightlifting competition.',
    tagline: 'Handles heavy workloads — data & iron.',
    accentGradient: 'from-amber-500/25 via-orange-500/10 to-transparent',
    borderIdle: 'border-white/10',
    borderActive: 'border-amber-400/80',
    badgeClasses: 'bg-orange-500/15 text-orange-300 border-orange-400/35',
    medallionClasses: 'from-orange-500/25 to-amber-500/10 border-amber-400/30',
    glowBoxShadow: '0 0 45px -4px rgba(245, 158, 11, 0.55), 0 0 18px rgba(251, 191, 36, 0.35)',
    conicColors: 'from 0deg, #f59e0b, #fb923c, #fde68a, #f59e0b',
    ballColor: '#fbbf24',
    ballGlow: '0 0 20px 6px rgba(251, 191, 36, 0.85)',
    glareColor: '#fb923c',
  },
  {
    id: '#004',
    rarity: 'EPIC',
    emoji: '🤼‍♂️',
    title: 'Kabaddi Tournament',
    badge: 'Runner-Up',
    achievement: 'Runner-up in the College Kabaddi Tournament.',
    tagline: 'Zero-latency evasion on the mat.',
    accentGradient: 'from-emerald-500/25 via-teal-500/10 to-transparent',
    borderIdle: 'border-white/10',
    borderActive: 'border-emerald-400/80',
    badgeClasses: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    medallionClasses: 'from-emerald-500/25 to-teal-500/10 border-emerald-400/30',
    glowBoxShadow: '0 0 45px -4px rgba(16, 185, 129, 0.55), 0 0 18px rgba(52, 211, 153, 0.35)',
    conicColors: 'from 0deg, #10b981, #2dd4bf, #a7f3d0, #10b981',
    ballColor: '#34d399',
    ballGlow: '0 0 20px 6px rgba(52, 211, 153, 0.85)',
    glareColor: '#34d399',
  },
  {
    id: '#005',
    rarity: 'EPIC',
    emoji: '🎪',
    title: 'Rajasthan Club',
    badge: 'Core • PR Team',
    achievement:
      'Served as a Core Member of the Rajasthan Club in college, contributing as a PR Team Member.',
    tagline: 'Turned outreach into packed campus events.',
    accentGradient: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
    borderIdle: 'border-white/10',
    borderActive: 'border-fuchsia-400/80',
    badgeClasses: 'bg-violet-500/15 text-violet-300 border-violet-400/35',
    medallionClasses: 'from-violet-500/25 to-fuchsia-500/10 border-violet-400/30',
    glowBoxShadow: '0 0 45px -4px rgba(168, 85, 247, 0.55), 0 0 18px rgba(232, 121, 249, 0.35)',
    conicColors: 'from 0deg, #a855f7, #e879f9, #f5d0fe, #a855f7',
    ballColor: '#e879f9',
    ballGlow: '0 0 20px 6px rgba(232, 121, 249, 0.85)',
    glareColor: '#c084fc',
  },
];

const BALL_SIZE = 22;
const BOUNCE_TIMES = [0, 0.22, 0.44, 0.56, 0.68, 0.78, 0.87, 0.94, 1];
const GRAVITY_EASES: Easing[] = [
  'easeOut',
  'easeIn',
  'easeOut',
  'easeIn',
  'easeOut',
  'easeIn',
  'easeOut',
  'easeIn',
];

const STEAM_PUFFS = [
  { id: 0, left: '22%', driftX: -22, riseY: -78, delay: 0, size: 22 },
  { id: 1, left: '38%', driftX: 12, riseY: -96, delay: 0.08, size: 28 },
  { id: 2, left: '52%', driftX: -14, riseY: -88, delay: 0.04, size: 24 },
  { id: 3, left: '68%', driftX: 20, riseY: -82, delay: 0.14, size: 26 },
  { id: 4, left: '46%', driftX: 6, riseY: -108, delay: 0.22, size: 30 },
  { id: 5, left: '30%', driftX: -16, riseY: -66, delay: 0.18, size: 18 },
  { id: 6, left: '76%', driftX: 26, riseY: -70, delay: 0.26, size: 20 },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.08 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 120, damping: 18 },
  },
};

interface BallFlight {
  key: number;
  startX: number;
  startY: number;
  midX: number;
  peakY: number;
  targetX: number;
  targetY: number;
  color: string;
  glow: string;
}

export default function ExtraCurricular() {
  const sectionRef = useRef(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const reducedMotion = Boolean(useReducedMotion());

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [ignitedIndex, setIgnitedIndex] = useState<number | null>(null);
  const [impactKey, setImpactKey] = useState(0);
  const [cooldownMap, setCooldownMap] = useState<Record<number, number>>({});
  const [ballFlight, setBallFlight] = useState<BallFlight | null>(null);

  const lastBallPosRef = useRef<{ x: number; y: number } | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const impactTimerRef = useRef<number | null>(null);
  const cooldownTimersRef = useRef<Record<number, number>>({});

  useEffect(() => {
    const cooldownTimers = cooldownTimersRef.current;
    return () => {
      if (impactTimerRef.current !== null) window.clearTimeout(impactTimerRef.current);
      Object.values(cooldownTimers).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const triggerCooldown = (index: number) => {
    setCooldownMap((prev) => ({
      ...prev,
      [index]: (prev[index] ?? 0) + 1,
    }));
    if (cooldownTimersRef.current[index]) {
      window.clearTimeout(cooldownTimersRef.current[index]);
    }
    cooldownTimersRef.current[index] = window.setTimeout(() => {
      setCooldownMap((prev) => {
        const next = { ...prev };
        delete next[index];
        return next;
      });
    }, 1350);
  };

  const activateCard = (index: number) => {
    const prevIndex = activeIndexRef.current;
    if (prevIndex === index) return;

    if (prevIndex !== null) {
      triggerCooldown(prevIndex);
    }

    // Clear any active cooldown on the newly entered card as its engine fires up
    if (cooldownTimersRef.current[index]) {
      window.clearTimeout(cooldownTimersRef.current[index]);
      delete cooldownTimersRef.current[index];
    }
    setCooldownMap((prev) => {
      if (!(index in prev)) return prev;
      const next = { ...prev };
      delete next[index];
      return next;
    });

    activeIndexRef.current = index;
    setActiveIndex(index);

    if (impactTimerRef.current !== null) {
      window.clearTimeout(impactTimerRef.current);
    }

    if (reducedMotion) {
      setIgnitedIndex(index);
      setBallFlight(null);
      return;
    }

    // Engine warms up immediately; full Clash Royale epic flare hits as the ball lands
    setIgnitedIndex(null);

    const gridEl = gridRef.current;
    const cardEl = cardRefs.current[index];
    if (gridEl && cardEl) {
      const gridRect = gridEl.getBoundingClientRect();
      const cardRect = cardEl.getBoundingClientRect();
      const targetX = cardRect.left - gridRect.left + cardRect.width / 2 - BALL_SIZE / 2;
      const targetY = cardRect.top - gridRect.top - BALL_SIZE / 2 + 2;

      const prevPos = lastBallPosRef.current;
      const startX = prevPos ? prevPos.x : targetX + (index % 3 === 2 ? 220 : -220);
      const startY = prevPos ? prevPos.y : targetY - 120;
      const midX = (startX + targetX) / 2;
      const peakY = Math.min(startY, targetY) - 110;

      lastBallPosRef.current = { x: targetX, y: targetY };

      setBallFlight((prev) => ({
        key: (prev?.key ?? 0) + 1,
        startX,
        startY,
        midX,
        peakY,
        targetX,
        targetY,
        color: cards[index].ballColor,
        glow: cards[index].ballGlow,
      }));

      // Trigger landing impact + full Epic glow right at the first bounce impact (t ≈ 0.44 * 950ms)
      impactTimerRef.current = window.setTimeout(() => {
        if (activeIndexRef.current === index) {
          setIgnitedIndex(index);
          setImpactKey((k) => k + 1);
        }
      }, 410);
    } else {
      setIgnitedIndex(index);
    }
  };

  const deactivateAll = () => {
    const prevIndex = activeIndexRef.current;
    if (prevIndex !== null) {
      triggerCooldown(prevIndex);
    }
    if (impactTimerRef.current !== null) {
      window.clearTimeout(impactTimerRef.current);
    }
    activeIndexRef.current = null;
    lastBallPosRef.current = null;
    setActiveIndex(null);
    setIgnitedIndex(null);
    setBallFlight(null);
  };

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: reducedMotion ? 0.15 : 0.6 }}
        className="mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 mb-4">
          <Sparkles size={13} className="text-amber-300" aria-hidden="true" />
          <span>HOVER TO IGNITE • CLICK TO FLIP</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Achievements &amp; Highlights</h2>
        <p className="text-zinc-400 max-w-2xl text-lg">
          Tech challenges, hackathons, sports, and campus leadership.
        </p>
      </motion.div>

      <motion.div
        ref={gridRef}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        onMouseLeave={deactivateAll}
        className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        {/* Shared Jumping Physics Ball */}
        <AnimatePresence>
          {!reducedMotion && ballFlight && activeIndex !== null && (
            <motion.div
              key={ballFlight.key}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-40 rounded-full"
              style={{
                width: BALL_SIZE,
                height: BALL_SIZE,
                background: `radial-gradient(circle at 32% 30%, #ffffff 0%, ${ballFlight.color} 55%, #09090b 100%)`,
                boxShadow: ballFlight.glow,
              }}
              initial={{
                x: ballFlight.startX,
                y: ballFlight.startY,
                scaleX: 0.85,
                scaleY: 1.15,
                opacity: 0,
              }}
              animate={{
                x: [
                  ballFlight.startX,
                  ballFlight.midX,
                  ballFlight.targetX,
                  ballFlight.targetX,
                  ballFlight.targetX,
                  ballFlight.targetX,
                  ballFlight.targetX,
                  ballFlight.targetX,
                  ballFlight.targetX,
                ],
                y: [
                  ballFlight.startY,
                  ballFlight.peakY,
                  ballFlight.targetY,
                  ballFlight.targetY - 42,
                  ballFlight.targetY,
                  ballFlight.targetY - 18,
                  ballFlight.targetY,
                  ballFlight.targetY - 7,
                  ballFlight.targetY,
                ],
                scaleX: [0.85, 0.96, 1.34, 0.88, 1.22, 0.94, 1.12, 0.98, 1],
                scaleY: [1.15, 1.04, 0.7, 1.14, 0.8, 1.06, 0.88, 1.02, 1],
                opacity: [0.4, 1, 1, 1, 1, 1, 1, 1, 1],
              }}
              exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.18 } }}
              transition={{
                x: { duration: 0.95, times: BOUNCE_TIMES, ease: 'linear' },
                y: { duration: 0.95, times: BOUNCE_TIMES, ease: GRAVITY_EASES },
                scaleX: { duration: 0.95, times: BOUNCE_TIMES, ease: 'easeInOut' },
                scaleY: { duration: 0.95, times: BOUNCE_TIMES, ease: 'easeInOut' },
                opacity: { duration: 0.95, times: BOUNCE_TIMES, ease: 'easeOut' },
              }}
            />
          )}
        </AnimatePresence>

        {cards.map((card, index) => (
          <HolographicCard
            key={card.id}
            card={card}
            index={index}
            isActive={activeIndex === index}
            isIgnited={ignitedIndex === index}
            impactKey={ignitedIndex === index ? impactKey : 0}
            cooldownKey={cooldownMap[index] ?? 0}
            reducedMotion={reducedMotion}
            setArticleRef={(el) => {
              cardRefs.current[index] = el;
            }}
            onActivate={() => activateCard(index)}
          />
        ))}
      </motion.div>
    </section>
  );
}

function HolographicCard({
  card,
  isActive,
  isIgnited,
  impactKey,
  cooldownKey,
  reducedMotion,
  setArticleRef,
  onActivate,
}: {
  card: TradingCard;
  index: number;
  isActive: boolean;
  isIgnited: boolean;
  impactKey: number;
  cooldownKey: number;
  reducedMotion: boolean;
  setArticleRef: (el: HTMLElement | null) => void;
  onActivate: () => void;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.article
      ref={setArticleRef}
      variants={cardVariants}
      className="group relative"
      onMouseEnter={onActivate}
    >
      {/* Train Engine Cooldown Steam & Smoke Layer */}
      <AnimatePresence>
        {!reducedMotion && cooldownKey > 0 && !isActive && (
          <motion.div
            key={`steam-${cooldownKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 inset-x-0 h-28 z-30"
          >
            {/* Subtle cooling steam hiss bar along the top exhaust */}
            <motion.div
              initial={{ opacity: 0.75, scaleX: 0.7, y: 18 }}
              animate={{ opacity: 0, scaleX: 1.1, y: -12 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className="mx-auto w-3/4 h-4 rounded-full bg-zinc-200/20 blur-md"
            />
            {STEAM_PUFFS.map((puff) => (
              <motion.span
                key={puff.id}
                style={{ left: puff.left, width: puff.size, height: puff.size }}
                className="absolute bottom-2 rounded-full bg-gradient-to-t from-zinc-400/50 via-zinc-200/45 to-white/30 blur-[6px]"
                initial={{ opacity: 0, y: 16, x: 0, scale: 0.45 }}
                animate={{
                  opacity: [0, 0.8, 0.45, 0],
                  y: [16, puff.riseY * 0.45, puff.riseY],
                  x: [0, puff.driftX * 0.5, puff.driftX],
                  scale: [0.45, 1.35, 2.2],
                }}
                transition={{
                  duration: 1.1,
                  delay: puff.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clash Royale Landing Impact Shockwave */}
      <AnimatePresence>
        {!reducedMotion && isIgnited && impactKey > 0 && (
          <motion.div
            key={`impact-${impactKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 w-24 h-6 rounded-full border-2"
            style={{ borderColor: card.ballColor }}
            initial={{ opacity: 0.95, scale: 0.35 }}
            animate={{ opacity: 0, scale: 2.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      <Tilt
        tiltEnable={!reducedMotion}
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        scale={reducedMotion ? 1 : isIgnited ? 1.035 : isActive ? 1.015 : 1}
        transitionSpeed={420}
        glareEnable={!reducedMotion}
        glareMaxOpacity={isIgnited ? 0.32 : 0.16}
        glareColor={card.glareColor}
        glarePosition="all"
        glareBorderRadius="16px"
        className="rounded-2xl"
      >
        <motion.button
          type="button"
          onFocus={onActivate}
          onClick={() => setIsFlipped((prev) => !prev)}
          aria-pressed={isFlipped}
          aria-label={`${card.title} (${card.badge}) card. ${isFlipped ? 'Showing backstory. Activate to flip to front.' : 'Showing competition details. Activate to flip for backstory.'}`}
          animate={
            reducedMotion
              ? undefined
              : isIgnited
                ? {
                    x: [0, -2.5, 2.5, -2, 2, -1.5, 1.5, 0],
                    y: [0, 2, -2, 1.5, -1.5, 1, -1, 0],
                    rotate: [0, -0.55, 0.55, -0.4, 0.4, -0.25, 0.25, 0],
                  }
                : cooldownKey > 0 && !isActive
                  ? { x: [0, -2, 2, -1, 1, 0], y: 0, rotate: 0 }
                  : isActive
                    ? { x: [0, -1.5, 1.5, 0], y: 0, rotate: 0 }
                    : { x: 0, y: 0, rotate: 0 }
          }
          transition={
            isIgnited && !reducedMotion
              ? {
                  repeat: Infinity,
                  repeatType: 'mirror',
                  duration: 0.42,
                  ease: 'easeInOut',
                }
              : { duration: 0.35, ease: 'easeInOut' }
          }
          className="relative w-full h-[350px] text-left cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={
              reducedMotion
                ? { duration: 0.15 }
                : { type: 'spring', stiffness: 210, damping: 22 }
            }
            className="relative z-10 w-full h-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front Face: Simple Icon + Title + Flip Prompt */}
            <div
              aria-hidden={isFlipped}
              className={`absolute inset-0 glass rounded-2xl border ${
                isIgnited ? card.borderActive : isActive ? 'border-white/30' : card.borderIdle
              } transition-all duration-300 overflow-hidden p-6 flex flex-col`}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                boxShadow: isIgnited
                  ? card.glowBoxShadow
                  : isActive
                    ? '0 0 24px -6px rgba(255,255,255,0.2)'
                    : undefined,
              }}
            >
              {/* Electric Lightning Border (strictly masked to the 2px perimeter, no spinning card behind) */}
              {!reducedMotion && isIgnited && (
                <ElectricBorderLightning color={card.ballColor} conicColors={card.conicColors} />
              )}

              {/* Background glow & engine ignition flash */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.accentGradient} ${
                  isIgnited ? 'opacity-100' : isActive ? 'opacity-75' : 'opacity-45'
                } transition-opacity duration-500 pointer-events-none`}
              />
              {isIgnited && !reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.7, scale: 0.8 }}
                  animate={{ opacity: 0, scale: 1.4 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.35),transparent_65%)] pointer-events-none"
                />
              )}

              {/* Top Rarity & Badge Row */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-mono tracking-wider text-zinc-400">
                  {card.rarity}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${card.badgeClasses}`}
                >
                  {card.badge}
                </span>
              </div>

              {/* Centered Icon + Minimal Title */}
              <div className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-2">
                <motion.div
                  animate={
                    reducedMotion
                      ? undefined
                      : isIgnited
                        ? { scale: [1, 1.12, 1.05] }
                        : { scale: 1 }
                  }
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${card.medallionClasses} border flex items-center justify-center text-5xl select-none shadow-lg mb-5`}
                >
                  <span aria-hidden="true">{card.emoji}</span>
                </motion.div>

                <h3 className="text-xl font-bold text-white leading-snug">
                  {card.title}
                </h3>
              </div>

              <div className="relative z-10 mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                <span>Flip card for more details</span>
                <RotateCw
                  size={13}
                  className="group-hover:rotate-90 transition-transform duration-300"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Back Face: Concise Details */}
            <div
              aria-hidden={!isFlipped}
              className={`absolute inset-0 glass rounded-2xl border ${
                isIgnited ? card.borderActive : 'border-white/15'
              } transition-all duration-300 overflow-hidden p-6 flex flex-col`}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                boxShadow: isIgnited ? card.glowBoxShadow : undefined,
              }}
            >
              {!reducedMotion && isIgnited && (
                <ElectricBorderLightning color={card.ballColor} conicColors={card.conicColors} />
              )}
              <div
                className={`absolute inset-0 bg-gradient-to-tr ${card.accentGradient} opacity-80 pointer-events-none`}
              />

              <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${card.badgeClasses}`}>
                  {card.badge}
                </span>
                <span className="text-xs font-mono text-zinc-400">{card.id}</span>
              </div>

              <div className="relative z-10 flex-grow flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                <p className="text-sm text-zinc-200 leading-relaxed mb-4">
                  {card.achievement}
                </p>
                <p className="text-xs font-mono text-zinc-400 italic">
                  &ldquo;{card.tagline}&rdquo;
                </p>
              </div>

              <div className="relative z-10 mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                <span>Click to flip back</span>
                <RotateCw size={13} aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </motion.button>
      </Tilt>
    </motion.article>
  );
}

const BORDER_BOLTS = [
  {
    id: 'top',
    d: 'M 14 4 L 68 9 L 96 2 L 146 10 L 182 2 L 234 9 L 270 3 L 306 6',
    duration: 1.05,
    delay: 0,
  },
  {
    id: 'right',
    d: 'M 316 18 L 310 82 L 318 132 L 311 198 L 318 254 L 310 326 L 317 376 L 314 412',
    duration: 1.15,
    delay: 0.18,
  },
  {
    id: 'bottom',
    d: 'M 306 426 L 248 420 L 210 428 L 156 420 L 116 428 L 62 421 L 16 426',
    duration: 1.1,
    delay: 0.1,
  },
  {
    id: 'left',
    d: 'M 4 412 L 10 346 L 2 292 L 9 228 L 2 172 L 10 108 L 3 56 L 6 18',
    duration: 1.2,
    delay: 0.25,
  },
];

function ElectricBorderLightning({
  color,
  conicColors,
}: {
  color: string;
  conicColors: string;
}) {
  return (
    <>
      {/* Masked 2px border runner — light travels around the exact rounded border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden p-[2.5px] z-20"
        style={{
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
          className="absolute -inset-[100%]"
          style={{ background: `conic-gradient(${conicColors})` }}
        />
      </div>

      {/* Crackling jagged lightning bolts along all 4 borders */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 430"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-20"
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      >
        <motion.rect
          x="2"
          y="2"
          width="316"
          height="426"
          rx="15"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeDasharray="90 220"
          animate={{ strokeDashoffset: [0, -620] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
          opacity={0.85}
        />

        {BORDER_BOLTS.map((bolt) => (
          <g key={bolt.id}>
            <motion.path
              d={bolt.d}
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="55 110"
              animate={{
                strokeDashoffset: [0, -330],
                opacity: [0.45, 0.95, 0.55],
              }}
              transition={{
                strokeDashoffset: {
                  repeat: Infinity,
                  duration: bolt.duration,
                  delay: bolt.delay,
                  ease: 'linear',
                },
                opacity: {
                  repeat: Infinity,
                  duration: 0.9,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                },
              }}
            />
            <motion.path
              d={bolt.d}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="40 125"
              animate={{
                strokeDashoffset: [0, -330],
                opacity: [0.5, 1, 0.6],
              }}
              transition={{
                strokeDashoffset: {
                  repeat: Infinity,
                  duration: bolt.duration,
                  delay: bolt.delay,
                  ease: 'linear',
                },
                opacity: {
                  repeat: Infinity,
                  duration: 0.9,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                },
              }}
            />
          </g>
        ))}
      </svg>
    </>
  );
}
