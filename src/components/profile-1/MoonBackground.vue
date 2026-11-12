<template>
  <div class="moon-sky-container" :class="{ 'is-dark': isDark }" aria-hidden="true">
    <!-- Interactive 3D Canvas Background -->
    <canvas ref="canvasRef" class="cosmic-3d-canvas"></canvas>

    <!-- Volumetric moonlight wash across the sky -->
    <div class="moonlight-rays"></div>

    <!-- Radiant 3D Moon with Interactive Tilt & Glow -->
    <div
      class="moon-wrapper"
      :style="{
        transform: `translate3d(${moonOffset.x}px, ${moonOffset.y}px, 0) rotateX(${moonTilt.x}deg) rotateY(${moonTilt.y}deg)`,
      }"
    >
      <div class="moon-halo-outer"></div>
      <div class="moon-halo-inner"></div>
      <div class="moon-sphere">
        <span class="crater crater-1"></span>
        <span class="crater crater-2"></span>
        <span class="crater crater-3"></span>
        <span class="crater crater-4"></span>
        <span class="crater crater-5"></span>
        <div class="moon-terminator"></div>
        <div class="moon-specular"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'

const isDark = ref(true)
const canvasRef = ref<HTMLCanvasElement | null>(null)

// Interactive Moon Parallax & 3D Tilt
const moonOffset = reactive({ x: 0, y: 0 })
const moonTilt = reactive({ x: 0, y: 0 })

let animationFrameId: number | null = null
let observer: MutationObserver | null = null
let onWindowResize: (() => void) | null = null

// 3D Point interface
interface Point3D {
  x: number
  y: number
  z: number
  baseX: number
  baseY: number
  baseZ: number
  vx: number
  vy: number
  vz: number
  size: number
  color: string
  brightness: number
  pulseSpeed: number
  pulsePhase: number
}

// 3D Shooting Star interface
interface ShootingStar {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  length: number
  life: number
  maxLife: number
  color: string
}

const updateThemeState = () => {
  const currentTheme = document.documentElement.getAttribute('data-theme')
  isDark.value = currentTheme === 'dark' || (!currentTheme && localStorage.getItem('theme') !== 'light')
}

onMounted(() => {
  updateThemeState()
  observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.attributeName === 'data-theme') {
        updateThemeState()
      }
    }
  })
  observer.observe(document.documentElement, { attributes: true })

  // Initialize 3D Canvas Scene
  init3dScene()
})

onUnmounted(() => {
  if (observer) observer.disconnect()
  if (animationFrameId) cancelAnimationFrame(animationFrameId)
  if (onWindowResize) window.removeEventListener('resize', onWindowResize)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('scroll', onScroll)
})

let mouseX = 0
let mouseY = 0
let targetRotX = 0
let targetRotY = 0
let currentRotX = 0
let currentRotY = 0
let scrollProgress = 0

const onPointerMove = (e: PointerEvent) => {
  const cx = window.innerWidth / 2
  const cy = window.innerHeight / 2
  mouseX = (e.clientX - cx) / cx
  mouseY = (e.clientY - cy) / cy

  targetRotY = mouseX * 0.35
  targetRotX = -mouseY * 0.35

  // Moon interactive tilt
  moonOffset.x = mouseX * -15
  moonOffset.y = mouseY * -10
  moonTilt.y = mouseX * 18
  moonTilt.x = -mouseY * 18
}

const onScroll = () => {
  const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1)
  scrollProgress = (window.scrollY / maxScroll) * Math.PI * 2
}

function init3dScene() {
  const canvas = canvasRef.value
  if (!canvas) return

  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) return

  let width = (canvas.width = window.innerWidth)
  let height = (canvas.height = window.innerHeight)
  let dpr = Math.min(window.devicePixelRatio || 1, 2)

  const resize = () => {
    if (!canvas) return
    width = canvas.width = window.innerWidth
    height = canvas.height = window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
  }

  onWindowResize = resize
  window.addEventListener('resize', onWindowResize)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })

  const isMobile = window.innerWidth < 768
  const particleCount = isMobile ? 45 : 95
  const points: Point3D[] = []

  // Color palette for 3D stars & cyber nodes
  const colors = isDark.value
    ? ['#00f0ff', '#7000ff', '#ffffff', '#38bdf8', '#c084fc']
    : ['#0284c7', '#7c3aed', '#3b82f6', '#9333ea', '#06b6d4']

  for (let i = 0; i < particleCount; i++) {
    const spread = isMobile ? 600 : 900
    const x = (Math.random() - 0.5) * spread * 2
    const y = (Math.random() - 0.5) * spread * 1.5
    const z = (Math.random() - 0.5) * 800

    points.push({
      x,
      y,
      z,
      baseX: x,
      baseY: y,
      baseZ: z,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      vz: (Math.random() - 0.5) * 0.2,
      size: Math.random() * 2.5 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      brightness: Math.random() * 0.5 + 0.5,
      pulseSpeed: Math.random() * 0.03 + 0.01,
      pulsePhase: Math.random() * Math.PI * 2,
    })
  }

  // 3D Icosahedron Wireframe Model
  // Vertices of regular icosahedron
  const phi = (1 + Math.sqrt(5)) / 2
  const rawVertices: [number, number, number][] = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ]

  const icoScale = isMobile ? 85 : 125
  const icoVertices = rawVertices.map(([vx, vy, vz]) => {
    const len = Math.sqrt(vx * vx + vy * vy + vz * vz)
    return {
      x: (vx / len) * icoScale,
      y: (vy / len) * icoScale,
      z: (vz / len) * icoScale,
    }
  })

  // Precompute edges for icosahedron (distance between connected vertices is ~2 / len * icoScale)
  const icoEdges: [number, number][] = []
  for (let i = 0; i < icoVertices.length; i++) {
    for (let j = i + 1; j < icoVertices.length; j++) {
      const dx = icoVertices[i].x - icoVertices[j].x
      const dy = icoVertices[i].y - icoVertices[j].y
      const dz = icoVertices[i].z - icoVertices[j].z
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
      // Icosahedron edge length is ~1.05 * icoScale
      if (dist < icoScale * 1.15) {
        icoEdges.push([i, j])
      }
    }
  }

  // 3D Shooting Stars pool
  const shootingStars: ShootingStar[] = []
  let meteorTimer = 0

  const spawnShootingStar = () => {
    const startX = (Math.random() - 0.2) * width - width * 0.2
    const startY = Math.random() * height * 0.4
    const startZ = Math.random() * 200 - 100
    const angle = (Math.PI / 6) + (Math.random() - 0.5) * 0.2
    const speed = Math.random() * 12 + 10

    shootingStars.push({
      x: startX,
      y: startY,
      z: startZ,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      vz: (Math.random() - 0.5) * 2,
      length: Math.random() * 80 + 60,
      life: 0,
      maxLife: Math.random() * 40 + 30,
      color: Math.random() > 0.5 ? '#00f0ff' : '#ffffff',
    })
  }

  // Rotation angles for 3D background
  let icoAngleX = 0
  let icoAngleY = 0
  let icoAngleZ = 0

  const fov = 450
  const zOffset = 650

  const render = () => {
    if (document.hidden) {
      animationFrameId = requestAnimationFrame(render)
      return
    }

    ctx.clearRect(0, 0, width, height)

    // Smooth lerp camera rotation
    currentRotX += (targetRotX - currentRotX) * 0.05
    currentRotY += (targetRotY - currentRotY) * 0.05

    const cosRX = Math.cos(currentRotX + scrollProgress * 0.2)
    const sinRX = Math.sin(currentRotX + scrollProgress * 0.2)
    const cosRY = Math.cos(currentRotY + scrollProgress * 0.3)
    const sinRY = Math.sin(currentRotY + scrollProgress * 0.3)

    const cx = width / 2
    const cy = height / 2

    // Project 3D points
    interface ProjectedPoint {
      sx: number
      sy: number
      scale: number
      z: number
      size: number
      color: string
      alpha: number
    }

    const projected: ProjectedPoint[] = []

    for (let i = 0; i < points.length; i++) {
      const p = points[i]
      p.pulsePhase += p.pulseSpeed

      // Subtle drifting
      p.x += p.vx
      p.y += p.vy
      p.z += p.vz

      // Wrap around bounding cube
      const bounds = isMobile ? 600 : 900
      if (p.x > bounds) p.x = -bounds
      if (p.x < -bounds) p.x = bounds
      if (p.y > bounds) p.y = -bounds
      if (p.y < -bounds) p.y = bounds
      if (p.z > 400) p.z = -400
      if (p.z < -400) p.z = 400

      // 3D rotation
      const y1 = p.y * cosRX - p.z * sinRX
      const z1 = p.y * sinRX + p.z * cosRX
      const x2 = p.x * cosRY + z1 * sinRY
      const z2 = -p.x * sinRY + z1 * cosRY

      const scale = fov / (fov + z2 + zOffset)
      const sx = cx + x2 * scale
      const sy = cy + y1 * scale

      // Depth alpha and brightness pulsing
      const depthAlpha = Math.max(0.1, Math.min(1, (z2 + 400) / 800))
      const pulse = Math.sin(p.pulsePhase) * 0.25 + 0.75
      const alpha = depthAlpha * p.brightness * pulse * (isDark.value ? 0.85 : 0.6)

      projected.push({
        sx,
        sy,
        scale,
        z: z2,
        size: Math.max(0.5, p.size * scale),
        color: p.color,
        alpha,
      })
    }

    // Draw 3D constellation lines between nearby points
    const maxDist = isMobile ? 70 : 110
    ctx.lineWidth = 1

    for (let i = 0; i < projected.length; i++) {
      const p1 = projected[i]
      if (p1.sx < -50 || p1.sx > width + 50 || p1.sy < -50 || p1.sy > height + 50) continue

      for (let j = i + 1; j < projected.length; j++) {
        const p2 = projected[j]
        const dx = p1.sx - p2.sx
        const dy = p1.sy - p2.sy
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < maxDist) {
          const lineAlpha = (1 - dist / maxDist) * Math.min(p1.alpha, p2.alpha) * 0.35
          ctx.beginPath()
          ctx.strokeStyle = isDark.value
            ? `rgba(0, 240, 255, ${lineAlpha})`
            : `rgba(2, 132, 199, ${lineAlpha})`
          ctx.moveTo(p1.sx, p1.sy)
          ctx.lineTo(p2.sx, p2.sy)
          ctx.stroke()
        }
      }
    }

    // Draw 3D Star Nodes
    for (let i = 0; i < projected.length; i++) {
      const p = projected[i]
      if (p.sx < -20 || p.sx > width + 20 || p.sy < -20 || p.sy > height + 20) continue

      ctx.save()
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      ctx.shadowBlur = isDark.value ? p.size * 3 : 0
      ctx.shadowColor = p.color

      ctx.beginPath()
      ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    // Render Floating 3D Icosahedron Gem in background
    icoAngleX += 0.004
    icoAngleY += 0.006
    icoAngleZ += 0.002

    // Center position for the 3D Gem (offset nicely in upper left / middle depending on screen)
    const icoCenterX = isMobile ? cx * 0.4 : cx * 0.35
    const icoCenterY = isMobile ? cy * 0.6 : cy * 0.75
    const icoCenterZ = 100

    const cosIX = Math.cos(icoAngleX + currentRotX)
    const sinIX = Math.sin(icoAngleX + currentRotX)
    const cosIY = Math.cos(icoAngleY + currentRotY)
    const sinIY = Math.sin(icoAngleY + currentRotY)
    const cosIZ = Math.cos(icoAngleZ)
    const sinIZ = Math.sin(icoAngleZ)

    const projectedIcoVerts = icoVertices.map((v) => {
      // Rotation Z
      const x1 = v.x * cosIZ - v.y * sinIZ
      const y1 = v.x * sinIZ + v.y * cosIZ
      const z1 = v.z

      // Rotation X
      const y2 = y1 * cosIX - z1 * sinIX
      const z2 = y1 * sinIX + z1 * cosIX

      // Rotation Y
      const x3 = x1 * cosIY + z2 * sinIY
      const z3 = -x1 * sinIY + z2 * cosIY

      const finalZ = z3 + icoCenterZ
      const scale = fov / (fov + finalZ + zOffset)
      return {
        sx: icoCenterX + x3 * scale,
        sy: icoCenterY + y2 * scale,
        z: finalZ,
        scale,
      }
    })

    // Draw Icosahedron Edges with glowing gradient
    ctx.lineWidth = 1.2
    for (let i = 0; i < icoEdges.length; i++) {
      const [idxA, idxB] = icoEdges[i]
      const va = projectedIcoVerts[idxA]
      const vb = projectedIcoVerts[idxB]

      const avgZ = (va.z + vb.z) / 2
      const edgeAlpha = Math.max(0.08, Math.min(0.35, (avgZ + 150) / 300)) * (isDark.value ? 1 : 0.7)

      ctx.beginPath()
      ctx.strokeStyle = isDark.value
        ? `rgba(112, 0, 255, ${edgeAlpha})`
        : `rgba(124, 58, 237, ${edgeAlpha})`
      ctx.moveTo(va.sx, va.sy)
      ctx.lineTo(vb.sx, vb.sy)
      ctx.stroke()
    }

    // Draw Icosahedron Vertices
    for (let i = 0; i < projectedIcoVerts.length; i++) {
      const v = projectedIcoVerts[i]
      ctx.save()
      ctx.globalAlpha = isDark.value ? 0.6 : 0.4
      ctx.fillStyle = '#00f0ff'
      ctx.shadowBlur = 6
      ctx.shadowColor = '#00f0ff'
      ctx.beginPath()
      ctx.arc(v.sx, v.sy, 2.2 * v.scale, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    // Shooting Stars update and draw
    meteorTimer++
    if (meteorTimer > (isMobile ? 180 : 120)) {
      spawnShootingStar()
      meteorTimer = 0
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const s = shootingStars[i]
      s.life++
      s.x += s.vx
      s.y += s.vy
      s.z += s.vz

      const progress = s.life / s.maxLife
      const alpha = Math.sin(progress * Math.PI) * 0.9

      if (s.life >= s.maxLife) {
        shootingStars.splice(i, 1)
        continue
      }

      const tailX = s.x - (s.vx / 10) * s.length
      const tailY = s.y - (s.vy / 10) * s.length

      const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y)
      grad.addColorStop(0, 'transparent')
      grad.addColorStop(0.7, s.color === '#00f0ff' ? 'rgba(0, 240, 255, 0.4)' : 'rgba(255, 255, 255, 0.3)')
      grad.addColorStop(1, s.color)

      ctx.save()
      ctx.globalAlpha = alpha
      ctx.strokeStyle = grad
      ctx.lineWidth = 1.8
      ctx.beginPath()
      ctx.moveTo(tailX, tailY)
      ctx.lineTo(s.x, s.y)
      ctx.stroke()

      // Bright head point
      ctx.fillStyle = '#ffffff'
      ctx.shadowBlur = 8
      ctx.shadowColor = s.color
      ctx.beginPath()
      ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    animationFrameId = requestAnimationFrame(render)
  }

  animationFrameId = requestAnimationFrame(render)
}
</script>

<style scoped>
.moon-sky-container {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
  transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 3D Canvas */
.cosmic-3d-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* Wide atmospheric moonlight wash across the sky */
.moonlight-rays {
  position: absolute;
  top: -10%;
  right: -5%;
  width: 80vw;
  height: 80vw;
  max-width: 1000px;
  max-height: 1000px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 75% 25%,
    rgba(224, 242, 254, 0.18) 0%,
    rgba(186, 230, 253, 0.1) 30%,
    rgba(125, 211, 252, 0.04) 55%,
    transparent 75%
  );
  filter: blur(40px);
  animation: shine-pulse 6s ease-in-out infinite alternate;
}

/* 3D Moon wrapper with hardware acceleration */
.moon-wrapper {
  position: absolute;
  top: 90px;
  right: 7%;
  width: 130px;
  height: 130px;
  perspective: 800px;
  transform-style: preserve-3d;
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: transform;
}

@media (max-width: 768px) {
  .moon-wrapper {
    top: 75px;
    right: 5%;
    width: 80px;
    height: 80px;
  }
}

/* Outer expansive celestial aura */
.moon-halo-outer {
  position: absolute;
  inset: -60px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(224, 242, 254, 0.45) 0%,
    rgba(186, 230, 253, 0.22) 45%,
    rgba(56, 189, 248, 0.08) 70%,
    transparent 100%
  );
  filter: blur(20px);
  animation: halo-breathe 5s ease-in-out infinite alternate;
}

/* Inner bright corona glow */
.moon-halo-inner {
  position: absolute;
  inset: -20px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.75) 0%,
    rgba(224, 242, 254, 0.45) 50%,
    transparent 80%
  );
  filter: blur(10px);
}

/* The physical 3D moon sphere with volumetric depth */
.moon-sphere {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(
    circle at 35% 35%,
    #ffffff 0%,
    #f8fafc 30%,
    #e2e8f0 60%,
    #cbd5e1 85%,
    #94a3b8 100%
  );
  box-shadow:
    inset -14px -14px 28px rgba(30, 41, 59, 0.4),
    inset 4px 4px 10px rgba(255, 255, 255, 0.95),
    0 0 25px rgba(255, 255, 255, 0.95),
    0 0 55px rgba(224, 242, 254, 0.75),
    0 0 110px rgba(186, 230, 253, 0.45);
  overflow: hidden;
  transform-style: preserve-3d;
}

/* Moon craters */
.crater {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(
    circle at 60% 60%,
    rgba(148, 163, 184, 0.45) 0%,
    rgba(100, 116, 139, 0.3) 80%
  );
  box-shadow:
    inset 1px 1px 2px rgba(51, 65, 85, 0.35),
    1px 1px 2px rgba(255, 255, 255, 0.6);
}

.crater-1 {
  width: 28px;
  height: 28px;
  top: 22%;
  left: 20%;
}

.crater-2 {
  width: 20px;
  height: 20px;
  top: 55%;
  left: 28%;
}

.crater-3 {
  width: 15px;
  height: 15px;
  top: 38%;
  left: 58%;
}

.crater-4 {
  width: 12px;
  height: 12px;
  top: 68%;
  left: 55%;
}

.crater-5 {
  width: 9px;
  height: 9px;
  top: 20%;
  left: 50%;
}

/* Soft twilight terminator shadow edge */
.moon-terminator {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(
    115deg,
    transparent 45%,
    rgba(15, 23, 42, 0.15) 70%,
    rgba(15, 23, 42, 0.35) 100%
  );
}

.moon-specular {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(
    circle at 30% 30%,
    rgba(255, 255, 255, 0.6) 0%,
    transparent 45%
  );
}

/* Animations */
@keyframes halo-breathe {
  0% {
    transform: scale(0.96);
    opacity: 0.8;
  }
  100% {
    transform: scale(1.08);
    opacity: 1;
  }
}

@keyframes shine-pulse {
  0% {
    transform: scale(0.95);
    opacity: 0.85;
  }
  100% {
    transform: scale(1.05);
    opacity: 1;
  }
}

/* Print support: Print background with moon and shine */
@media print {
  .moon-sky-container {
    display: block !important;
    opacity: 1 !important;
    visibility: visible !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
}
</style>
