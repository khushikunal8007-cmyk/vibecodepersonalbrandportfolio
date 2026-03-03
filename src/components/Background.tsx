import { motion } from 'motion/react';

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#0F172A]">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Futuristic Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3B82F615_1px,transparent_1px),linear-gradient(to_bottom,#3B82F615_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Floating Holographic Screens */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 100 }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            y: [0, -40, 0],
            x: [0, i % 2 === 0 ? 20 : -20, 0],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.5,
          }}
          className="absolute glass rounded-lg border-highlight/20 p-2 lg:p-4"
          style={{
            width: 'clamp(100px, 20vw, 350px)',
            height: 'clamp(70px, 15vw, 250px)',
            top: `${20 + i * 15}%`,
            left: `${10 + i * 18}%`,
            transform: `rotate(${i * 5}deg)`,
          }}
        >
          <div className="w-full h-1 lg:h-2 bg-highlight/20 rounded mb-1 lg:mb-2" />
          <div className="w-3/4 h-0.5 lg:h-1 bg-highlight/10 rounded mb-0.5 lg:mb-1" />
          <div className="w-1/2 h-0.5 lg:h-1 bg-highlight/10 rounded" />
          <div className="absolute inset-0 bg-gradient-to-br from-highlight/5 to-transparent" />
        </motion.div>
      ))}

      {/* Glowing Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          animate={{
            y: [0, -1000],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 20,
          }}
          className="absolute w-1 h-1 bg-highlight rounded-full blur-[1px]"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: `-5%`,
          }}
        />
      ))}

      {/* Large Glowing Orbs (Lab Lighting) */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[20%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[150px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[10%] w-[40%] h-[40%] bg-highlight/10 rounded-full blur-[120px]"
      />
    </div>
  );
}

