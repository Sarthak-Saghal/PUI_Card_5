import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { Settings, Plus, ArrowUpRight, Zap } from "lucide-react";

const avatars = [
  "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=200",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200",
  "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=200",
];

const positions = [
  { top: "12%", left: "72%" },
  { top: "35%", left: "82%" },
  { top: "62%", left: "70%" },
  { top: "68%", left: "22%" },
  { top: "45%", left: "8%" },
  { top: "18%", left: "12%" },
];

const BentoOrbitCard = () => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const sx = useSpring(mouseX, springConfig);
  const sy = useSpring(mouseY, springConfig);

  const rotateX = useTransform(sy, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-12deg", "12deg"]);

  const mousePX = useTransform(sx, [-0.5, 0.5], [0, 100]);
  const mousePY = useTransform(sy, [-0.5, 0.5], [0, 100]);
  const background = useMotionTemplate`radial-gradient(300px circle at ${mousePX}% ${mousePY}%, rgba(255, 138, 76, 0.15), transparent 80%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    // Only apply tilt on desktop/mouse
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    // p-4 ensures card doesn't touch screen edges on mobile
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f0f2f5] p-4 sm:p-10 font-sans overflow-hidden">
      
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          mouseX.set(0);
          mouseY.set(0);
        }}
        // The card is w-full but limited to 420px max. Height is responsive.
        style={{ 
          rotateX: typeof window !== 'undefined' && window.innerWidth > 768 ? rotateX : 0, 
          rotateY: typeof window !== 'undefined' && window.innerWidth > 768 ? rotateY : 0, 
          transformStyle: "preserve-3d" 
        }}
        className="relative w-full max-w-[420px] aspect-[4/6] min-h-[520px] sm:min-h-[580px] rounded-[32px] sm:rounded-[48px] bg-white/80 backdrop-blur-2xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] border border-white overflow-hidden group"
      >
        <motion.div className="absolute inset-0 z-0 pointer-events-none" style={{ background }} />

        {/* Orbit Section - Height takes up top 60% */}
        <div className="absolute top-0 left-0 w-full h-[55%] sm:h-[60%] flex items-center justify-center">
          
          {/* Responsive Orbit Rings */}
          {[ 'w-[75%] aspect-square', 'w-[55%] aspect-square', 'w-[35%] aspect-square'].map((sizeClass, i) => (
            <motion.div
              key={i}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ repeat: Infinity, duration: 25 + i * 10, ease: "linear" }}
              className={`absolute rounded-full border border-dashed border-orange-500/15 ${sizeClass}`}
            />
          ))}

          {/* Center Avatar Node - Scaled for mobile */}
          <motion.div
            style={{ translateZ: "60px" }}
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative z-20 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-[24px] sm:rounded-[32px] p-1 bg-gradient-to-br from-orange-400 to-pink-500 shadow-xl"
          >
            <div className="w-full h-full rounded-[20px] sm:rounded-[26px] overflow-hidden border-2 border-white/50 bg-white">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"
                className="w-full h-full object-cover"
                alt="center"
              />
            </div>
          </motion.div>

          {/* Orbit Satellites - Percentage based positions scale automatically */}
          {avatars.map((img, i) => (
            <motion.div
              key={i}
              style={{
                translateZ: "30px",
                top: positions[i].top,
                left: positions[i].left,
              }}
              className="absolute w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-white shadow-lg bg-white"
            >
              <img src={img} className="w-full h-full object-cover" alt={`friend-${i}`} />
            </motion.div>
          ))}
        </div>

        {/* Content Section - Responsive spacing and font sizes */}
        <div className="absolute bottom-0 left-0 w-full p-6 sm:p-10 pt-0 flex flex-col items-center text-center z-30">
          
          <motion.div style={{ translateZ: "20px" }} className="mb-3 flex items-center gap-2 bg-orange-100/80 text-orange-600 px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
            <Zap size={10} fill="currentColor" />
            Social Active
          </motion.div>

          <motion.div style={{ translateZ: "40px" }}>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              893
              <span className="block text-[10px] sm:text-xs font-semibold text-slate-400 mt-1 uppercase tracking-[0.15em]">Connected Friends</span>
            </h2>
          </motion.div>

          <motion.p
            style={{ translateZ: "10px" }}
            className="mt-4 sm:mt-6 text-sm sm:text-[15px] text-slate-500 leading-relaxed max-w-[280px] sm:max-w-none"
          >
            The next generation of <span className="text-slate-900 font-bold">Web3 Social</span>. 
            Send assets to anyone in your orbit.
          </motion.p>

          {/* Action Bar - Adapts to width */}
          <motion.div 
            style={{ translateZ: "30px" }}
            className="mt-6 sm:mt-8 w-full flex items-center justify-between gap-2 sm:gap-3"
          >
            <button className="flex-1 h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-slate-900 text-white text-sm sm:text-base font-bold flex items-center justify-center gap-2 group/btn relative overflow-hidden transition-transform active:scale-95">
               <span className="relative z-10">Expand Network</span>
               <ArrowUpRight size={16} className="relative z-10 group-hover/btn:translate-x-1 transition-transform" />
               <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
            </button>
            
            <button className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 hover:text-orange-500 transition-all active:scale-90">
              <Settings size={20} />
            </button>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Background Blobs - Responsive sizes */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 opacity-30 sm:opacity-40 pointer-events-none">
        <div className="absolute top-[5%] left-[10%] w-64 sm:w-96 h-64 sm:h-96 bg-orange-200 blur-[80px] sm:blur-[120px] rounded-full" />
        <div className="absolute bottom-[5%] right-[10%] w-64 sm:w-96 h-64 sm:h-96 bg-blue-200 blur-[80px] sm:blur-[120px] rounded-full" />
      </div>
    </div>
  );
};

export default BentoOrbitCard;