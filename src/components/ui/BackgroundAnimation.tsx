import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function BackgroundAnimation() {
  const [clickSpawns, setClickSpawns] = useState<{ id: number; x: number; y: number; type: number }[]>([])

  // Global click listener to spawn cute images
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newSpawn = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
        type: Math.floor(Math.random() * 3), // random icon type
      }
      setClickSpawns((prev) => [...prev, newSpawn])

      // Remove after animation completes
      setTimeout(() => {
        setClickSpawns((prev) => prev.filter((spawn) => spawn.id !== newSpawn.id))
      }, 1500)
    }

    window.addEventListener("click", handleClick)
    return () => window.removeEventListener("click", handleClick)
  }, [])

  // Generate some random positions for our floating shapes
  const shapes = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    size: Math.random() * 150 + 50,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    isPrimary: i % 2 === 0,
  }))

  const cuteEmojis = ["✨", "💖", "🌸", "⭐", "🦋"]

  return (
    <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none bg-background">
      {/* Static floating blurred orbs */}
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className={`absolute rounded-full mix-blend-multiply blur-3xl opacity-30 dark:opacity-20 dark:mix-blend-screen`}
          style={{
            width: shape.size,
            height: shape.size,
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            background: shape.isPrimary
              ? "radial-gradient(circle, hsl(var(--primary)) 0%, rgba(255,255,255,0) 70%)"
              : "radial-gradient(circle, hsl(var(--secondary)) 0%, rgba(255,255,255,0) 70%)",
          }}
          animate={{
            x: ["0%", "10%", "-5%", "0%"],
            y: ["0%", "-10%", "5%", "0%"],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "linear",
            delay: shape.delay,
          }}
        />
      ))}
      <div className="absolute inset-0 bg-white/40 dark:bg-black/40 backdrop-blur-[50px]"></div>

      {/* Click animations */}
      <AnimatePresence>
        {clickSpawns.map((spawn) => (
          <motion.div
            key={spawn.id}
            initial={{ opacity: 1, scale: 0.5, x: spawn.x - 20, y: spawn.y - 20, rotate: -20 }}
            animate={{ 
              opacity: 0, 
              scale: 2, 
              y: spawn.y - 150, // Float up
              x: spawn.x - 20 + (Math.random() * 40 - 20), // Drift slightly left/right
              rotate: Math.random() * 90 - 45 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute text-4xl pointer-events-none z-50 drop-shadow-md"
            style={{ left: 0, top: 0 }} // Positioning handled by framer-motion x/y
          >
            {cuteEmojis[spawn.type % cuteEmojis.length]}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
