import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface ParticleNode {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  endX: number;
  endY: number;
}

const AnimatedBackground = () => {
  const particleNodes = useMemo(() => {
    const nodes: ParticleNode[] = [];
    for (let i = 0; i < 8; i++) {
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      nodes.push({
        id: i,
        x: startX,
        y: startY,
        endX: Math.random() * 100,
        endY: Math.random() * 100,
        size: Math.random() * 8 + 4,
        duration: Math.random() * 20 + 25,
        delay: Math.random() * 5,
      });
    }
    return nodes;
  }, []);

  const floatingParticles = useMemo(() => {
    const particles = [];
    for (let i = 0; i < 25; i++) {
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 80 + 40;
      particles.push({
        id: i,
        x: startX,
        y: startY,
        endX: (startX + Math.cos(angle) * distance) % 100,
        endY: (startY + Math.sin(angle) * distance) % 100,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 15 + 20,
        delay: Math.random() * 8,
      });
    }
    return particles;
  }, []);

  const gridLines = useMemo(() => {
    const lines = [];
    for (let i = 0; i < 10; i++) {
      lines.push({
        id: `v-${i}`,
        position: i * 10,
        isVertical: true,
        delay: i * 0.2,
      });
    }
    for (let i = 0; i < 10; i++) {
      lines.push({
        id: `h-${i}`,
        position: i * 10,
        isVertical: false,
        delay: i * 0.2,
      });
    }
    return lines;
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/50 to-cyan-50/70">

        <div className="absolute inset-0 opacity-30">
          {gridLines.map((line) => (
            <motion.div
              key={line.id}
              className="absolute bg-gradient-to-r from-transparent via-blue-400/20 to-transparent"
              style={{
                [line.isVertical ? 'left' : 'top']: `${line.position}%`,
                [line.isVertical ? 'width' : 'height']: '1px',
                [line.isVertical ? 'height' : 'width']: '100%',
              }}
              initial={{ opacity: 0.1 }}
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: line.delay,
              }}
            />
          ))}
        </div>

        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: 'radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
          }}
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="absolute bottom-0 right-0 w-full h-full"
          style={{
            background: 'radial-gradient(circle at 80% 70%, rgba(6, 182, 212, 0.12) 0%, transparent 50%)',
          }}
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 3,
          }}
        />

        <motion.div
          className="absolute top-1/2 left-1/2 w-full h-full"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.1) 0%, transparent 50%)',
          }}
          animate={{
            opacity: [0.15, 0.35, 0.15],
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {particleNodes.map((node, index) => {
          const midX1 = node.x + (node.endX - node.x) * 0.33 + (Math.random() - 0.5) * 30;
          const midY1 = node.y + (node.endY - node.y) * 0.33 + (Math.random() - 0.5) * 30;
          const midX2 = node.x + (node.endX - node.x) * 0.66 + (Math.random() - 0.5) * 30;
          const midY2 = node.y + (node.endY - node.y) * 0.66 + (Math.random() - 0.5) * 30;

          return (
            <React.Fragment key={node.id}>
              <motion.div
                className="absolute rounded-full bg-gradient-radial from-blue-400/40 to-cyan-400/0"
                style={{
                  width: `${node.size * 10}px`,
                  height: `${node.size * 10}px`,
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  translateX: '-50%',
                  translateY: '-50%',
                }}
                animate={{
                  left: [`${node.x}%`, `${midX1}%`, `${midX2}%`, `${node.endX}%`, `${midX2}%`, `${midX1}%`, `${node.x}%`],
                  top: [`${node.y}%`, `${midY1}%`, `${midY2}%`, `${node.endY}%`, `${midY2}%`, `${midY1}%`, `${node.y}%`],
                  scale: [1, 1.2, 1.3, 1.1, 1.3, 1.2, 1],
                  opacity: [0.3, 0.5, 0.6, 0.5, 0.6, 0.5, 0.3],
                }}
                transition={{
                  duration: node.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: node.delay,
                }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-blue-400/30"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeOut',
                    delay: node.delay + index * 0.3,
                  }}
                />
              </motion.div>

              <motion.div
                className="absolute w-2 h-2 rounded-full bg-blue-500/60 shadow-lg shadow-blue-500/50"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  translateX: '-50%',
                  translateY: '-50%',
                }}
                animate={{
                  left: [`${node.x}%`, `${midX1}%`, `${midX2}%`, `${node.endX}%`, `${midX2}%`, `${midX1}%`, `${node.x}%`],
                  top: [`${node.y}%`, `${midY1}%`, `${midY2}%`, `${node.endY}%`, `${midY2}%`, `${midY1}%`, `${node.y}%`],
                  scale: [1, 1.2, 1, 1.2, 1, 1.2, 1],
                  opacity: [0.6, 0.8, 1, 0.8, 1, 0.8, 0.6],
                }}
                transition={{
                  duration: node.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: node.delay,
                }}
              />
            </React.Fragment>
          );
        })}

        {particleNodes.map((node, index) => {
          const nextNode = particleNodes[(index + 1) % particleNodes.length];
          return (
            <motion.svg
              key={`line-${node.id}`}
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ overflow: 'visible' }}
            >
              <motion.line
                x1={`${node.x}%`}
                y1={`${node.y}%`}
                x2={`${nextNode.x}%`}
                y2={`${nextNode.y}%`}
                stroke="url(#gradient)"
                strokeWidth="1"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 0.3, 0],
                  strokeDashoffset: [0, 100],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: index * 0.5,
                }}
                strokeDasharray="5 5"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(59, 130, 246, 0.3)" />
                  <stop offset="50%" stopColor="rgba(6, 182, 212, 0.4)" />
                  <stop offset="100%" stopColor="rgba(14, 165, 233, 0.3)" />
                </linearGradient>
              </defs>
            </motion.svg>
          );
        })}

        {floatingParticles.map((particle) => {
          const midX = particle.x + (particle.endX - particle.x) * 0.5 + (Math.random() - 0.5) * 20;
          const midY = particle.y + (particle.endY - particle.y) * 0.5 + (Math.random() - 0.5) * 20;

          return (
            <motion.div
              key={particle.id}
              className="absolute rounded-full bg-gradient-to-br from-blue-400/40 to-cyan-400/40"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                translateX: '-50%',
                translateY: '-50%',
              }}
              animate={{
                left: [`${particle.x}%`, `${midX}%`, `${particle.endX}%`, `${midX}%`, `${particle.x}%`],
                top: [`${particle.y}%`, `${midY}%`, `${particle.endY}%`, `${midY}%`, `${particle.y}%`],
                opacity: [0.2, 0.4, 0.6, 0.4, 0.2],
                scale: [1, 1.1, 1.2, 1.1, 1],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: particle.delay,
              }}
            />
          );
        })}

        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px),
              linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '60px 60px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        />
      </div>
    </div>
  );
};

export default AnimatedBackground;
