'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const SHAPE_COLORS = {
  orange: {
    border: 'var(--shape-primary-border, rgba(255, 107, 0, 0.4))',
    bg: 'var(--shape-primary-bg, rgba(255, 107, 0, 0.08))',
    shadow: 'var(--primary-glow, rgba(255, 107, 0, 0.15))',
  },
  purple: {
    border: 'rgba(162, 0, 255, 0.4)',
    bg: 'rgba(162, 0, 255, 0.08)',
    shadow: 'rgba(162, 0, 255, 0.15)',
  },
  blue: {
    border: 'rgba(0, 163, 255, 0.4)',
    bg: 'rgba(0, 163, 255, 0.08)',
    shadow: 'rgba(0, 163, 255, 0.15)',
  },
}

function CubeShape({ size = 60, color = 'orange', rotate = { x: -20, y: 30 } }) {
  const c = SHAPE_COLORS[color]
  const half = size / 2
  const faceStyle = {
    position: 'absolute',
    width: size,
    height: size,
    border: `2px solid ${c.border}`,
    background: c.bg,
    borderRadius: 3,
    backfaceVisibility: 'visible',
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        transformStyle: 'preserve-3d',
        transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
      }}
    >
      <div style={{ ...faceStyle, transform: `translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateY(180deg) translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateY(90deg) translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateY(-90deg) translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateX(90deg) translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateX(-90deg) translateZ(${half}px)` }} />
    </div>
  )
}

function DonutShape({ size = 80, thickness, color = 'purple', rotate = { x: 60, z: 30 } }) {
  const c = SHAPE_COLORS[color]
  const finalThickness = thickness || size * 0.18
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: `${finalThickness}px solid ${c.border}`,
        background: 'transparent',
        transform: `rotateX(${rotate.x}deg) rotateZ(${rotate.z}deg)`,
        boxShadow: `0 4px 16px ${c.shadow}`,
        backdropFilter: 'blur(4px)',
      }}
    />
  )
}

function PyramidShape({ size = 60, color = 'blue', rotate = { x: -10, y: 25 } }) {
  const c = SHAPE_COLORS[color]
  const half = size / 2
  const height = size * 1.2

  const faceBase = {
    position: 'absolute',
    width: 0,
    height: 0,
    borderLeft: `${half}px solid transparent`,
    borderRight: `${half}px solid transparent`,
    borderBottom: `${height}px solid ${c.bg}`,
    borderBottomColor: c.border,
    transformOrigin: '50% 100%',
    filter: `drop-shadow(0 2px 8px ${c.shadow})`,
  }

  return (
    <div
      style={{
        width: size,
        height: height,
        position: 'relative',
        transformStyle: 'preserve-3d',
        transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
      }}
    >
      <div style={{ ...faceBase, transform: `rotateY(0deg) translateZ(${half}px) rotateX(15deg)` }} />
      <div style={{ ...faceBase, transform: `rotateY(90deg) translateZ(${half}px) rotateX(15deg)` }} />
      <div style={{ ...faceBase, transform: `rotateY(180deg) translateZ(${half}px) rotateX(15deg)`, opacity: 0.8 }} />
      <div style={{ ...faceBase, transform: `rotateY(270deg) translateZ(${half}px) rotateX(15deg)`, opacity: 0.8 }} />
      <div style={{
        position: 'absolute',
        width: size,
        height: size,
        background: c.bg,
        border: `1px solid ${c.border}`,
        transform: `rotateX(-90deg) translateZ(${height}px)`,
      }} />
    </div>
  )
}

function BlobShape({ size = 400, color = 'orange', opacity = 0.15 }) {
  const c = SHAPE_COLORS[color]
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle at 30% 30%, ${c.border.replace('0.4', '0.7')} 0%, ${c.bg.replace('0.08', '0.3')} 40%, transparent 80%)`,
        filter: 'blur(80px)',
        opacity: opacity,
        pointerEvents: 'none',
        willChange: 'transform',
        mixBlendMode: 'var(--blob-mix, screen)'
      }}
    />
  )
}

export default function FloatingShapes({ shapes = [] }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
        perspective: '1000px',
      }}
    >
      {shapes.map((s, i) => {
        const depth = s.depth || 0.2
        const moveX = mousePos.x * 60 * depth
        const moveY = mousePos.y * 60 * depth

        return (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              ...s.position,
              transformStyle: 'preserve-3d',
            }}
            animate={{
              x: moveX,
              y: moveY,
            }}
            transition={{
              type: 'spring',
              stiffness: 40,
              damping: 15,
              mass: 1,
            }}
          >
            {s.type === 'cube' && <CubeShape size={s.size} color={s.color} rotate={s.rotate} />}
            {s.type === 'donut' && <DonutShape size={s.size} thickness={s.thickness} color={s.color} rotate={s.rotate} />}
            {s.type === 'pyramid' && <PyramidShape size={s.size} color={s.color} rotate={s.rotate} />}
            {s.type === 'blob' && <BlobShape size={s.size} color={s.color} opacity={s.opacity} />}
          </motion.div>
        )
      })}
    </div>
  )
}
