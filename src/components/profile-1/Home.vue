<template>
  <section id="home" class="hero">
    <!-- LEFT: Hero Content & 3D Interactive Details -->
    <div class="hero-content">
      <!-- 3D Availability Pill -->
      <div class="status-pill-3d" data-aos="fade-down" data-aos-duration="900">
        <span class="status-radar">
          <span class="radar-dot"></span>
          <span class="radar-ring"></span>
        </span>
        <span class="status-text">Available for Senior Roles & Architecture</span>
      </div>

      <!-- Main Heading with 3D Shimmer -->
      <h1 data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
        Hi, I'm <span class="highlight-name">Ravy Reaksmey</span> <span class="wave">👋</span>
      </h1>

      <div class="hero-position" data-aos="fade-up" data-aos-duration="1100" data-aos-delay="180">
        <h2 class="hero-role">Senior Software Developer</h2>
        <span class="role-tag">Microservices & Distributed Systems</span>
      </div>

      <p class="hero-description" data-aos="fade-up" data-aos-duration="1200" data-aos-delay="240">
        {{ homeDesc }}
      </p>

      <!-- 3D Quick Metrics Strip -->
      <div class="metrics-grid-3d" data-aos="fade-up" data-aos-duration="1100" data-aos-delay="300">
        <div class="metric-card-3d" ref="metricCard1">
          <span class="metric-val">4+</span>
          <span class="metric-lbl">Years Experience</span>
        </div>
        <div class="metric-card-3d" ref="metricCard2">
          <span class="metric-val">10+</span>
          <span class="metric-lbl">Microservices</span>
        </div>
        <div class="metric-card-3d" ref="metricCard3">
          <span class="metric-val">99.9%</span>
          <span class="metric-lbl">High-Scale Uptime</span>
        </div>
      </div>

      <!-- Location Info -->
      <div class="location-3d" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="360">
        <div class="loc-icon-bubble">
          <i class="fas fa-map-marker-alt"></i>
        </div>
        <span>Sen Sok District, Phnom Penh, Cambodia</span>
      </div>

      <!-- Interactive 3D CTA Buttons -->
      <div class="cta-group-3d" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="420">
        <a href="#projects" class="btn-3d btn-primary-3d">
          <span class="btn-shine"></span>
          <i class="fas fa-rocket"></i>
          <span>Explore Projects</span>
        </a>
      </div>
    </div>

    <!-- RIGHT: 3D Holographic Stage & Avatar with Gyroscope Rings -->
    <div
      class="hero-hologram-stage"
      data-aos="zoom-in"
      data-aos-duration="1400"
      data-aos-delay="200"
    >
      <!-- Concentric 3D Gyroscope Orbital Rings -->
      <div class="gyro-ring gyro-ring-1"></div>
      <div class="gyro-ring gyro-ring-2"></div>
      <div class="gyro-ring gyro-ring-3"></div>

      <!-- Holographic Projection Base -->
      <div class="holo-pedestal"></div>

      <!-- 3D Interactive Card (Tilted with mouse) -->
      <div class="avatar-card-3d" ref="cardRef">
        <!-- Hologram Laser Scan Beam -->
        <div class="holo-scanline"></div>

        <!-- Avatar Image Frame -->
        <div class="avatar-frame-3d">
          <img
            src="/img/my-img/me.JPG"
            alt="Ravy Reaksmey - Senior Software Developer"
            class="avatar-photo"
          />
          <div class="avatar-depth-glow"></div>
        </div>

        <!-- 3D Floating Tech Badges (Pop out in Z-space) -->
        <div class="holo-badge badge-dotnet float-slow">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg"
            alt=".NET"
            class="badge-icon"
          />
          <span class="badge-text">.NET 8</span>
        </div>

        <div class="holo-badge badge-kafka float-medium">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg"
            alt="Kafka"
            class="badge-icon"
          />
          <span class="badge-text">Kafka</span>
        </div>

        <div class="holo-badge badge-vue float-fast">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
            alt="Vue.js"
            class="badge-icon"
          />
          <span class="badge-text">Vue 3</span>
        </div>

        <div class="holo-badge badge-docker float-slow-alt">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
            alt="Docker"
            class="badge-icon"
          />
          <span class="badge-text">Docker</span>
        </div>

        <div class="holo-badge badge-ts float-medium-alt">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
            alt="TypeScript"
            class="badge-icon"
          />
          <span class="badge-text">TypeScript</span>
        </div>

        <div class="holo-badge badge-node float-fast-alt">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
            alt="Node.js"
            class="badge-icon"
          />
          <span class="badge-text">Node.js</span>
        </div>

        <div class="holo-badge badge-laravel float-medium">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg"
            alt="Laravel"
            class="badge-icon"
          />
          <span class="badge-text">Laravel</span>
        </div>

        <div class="holo-badge badge-nestjs float-slow-alt">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg"
            alt="NestJS"
            class="badge-icon"
          />
          <span class="badge-text">NestJS</span>
        </div>

        <div class="holo-badge badge-postgres float-fast">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
            alt="PostgreSQL"
            class="badge-icon"
          />
          <span class="badge-text">PostgreSQL</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { init3dTilt } from '@/utils/tilt3d'

const cardRef = ref<HTMLElement | null>(null)
const metricCard1 = ref<HTMLElement | null>(null)
const metricCard2 = ref<HTMLElement | null>(null)
const metricCard3 = ref<HTMLElement | null>(null)

let cleanups: (() => void)[] = []

onMounted(() => {
  // Apply 3D tilt with depth and specular glare
  if (cardRef.value) {
    cleanups.push(
      init3dTilt(cardRef.value, {
        maxTilt: 16,
        perspective: 1100,
        scale: 1.03,
        speed: 0.1,
      })
    )
  }

  const metricCards = [metricCard1.value, metricCard2.value, metricCard3.value]
  metricCards.forEach((card) => {
    if (card) {
      cleanups.push(
        init3dTilt(card, {
          maxTilt: 12,
          perspective: 800,
          scale: 1.05,
          speed: 0.15,
        })
      )
    }
  })
})

onUnmounted(() => {
  cleanups.forEach((cleanup) => cleanup())
})

const homeDesc =
  'Senior Software Developer specializing in architecting resilient microservices, high-throughput distributed systems, and modern full-stack web applications. With over 4+ years of professional engineering experience across .NET, event-driven architectures (Kafka), and scalable cloud ecosystems, I transform complex business challenges into high-performance, mission-critical platforms built for reliability and scale.'
</script>

<style scoped>
/* Hero Main Container */
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3.5rem;
  min-height: calc(100vh - 120px);
  padding: 4rem 1.5rem 6rem;
  position: relative;
  z-index: 1;
}

.hero-content {
  flex: 1.25;
  max-width: 640px;
}

/* 3D Status Radar Pill */
.status-pill-3d {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.45rem 1.1rem;
  border-radius: 50px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.12),
    0 1px 0 rgba(255, 255, 255, 0.1) inset;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
}

.status-pill-3d:hover {
  border-color: #00ff88;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 255, 136, 0.2);
}

.status-radar {
  position: relative;
  width: 12px;
  height: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radar-dot {
  width: 8px;
  height: 8px;
  background: #00ff88;
  border-radius: 50%;
  box-shadow: 0 0 10px #00ff88;
}

.radar-ring {
  position: absolute;
  inset: -4px;
  border: 1.5px solid #00ff88;
  border-radius: 50%;
  animation: radarPing 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes radarPing {
  0% {
    transform: scale(0.6);
    opacity: 1;
  }
  100% {
    transform: scale(2.2);
    opacity: 0;
  }
}

.status-text {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: 0.2px;
}

/* Heading & Typography */
.hero h1 {
  font-size: clamp(2.4rem, 5vw, 3.8rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.8px;
  margin-bottom: 0.75rem;
}

.highlight-name {
  background: linear-gradient(135deg, var(--accent) 0%, #a855f7 50%, var(--accent-2) 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientFlow 5s ease infinite;
}

@keyframes gradientFlow {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.hero-position {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.25rem;
}

.hero-role {
  font-size: clamp(1.4rem, 3vw, 2rem);
  font-weight: 700;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
  line-height: 1.3;
}

.role-tag {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent);
  background: rgba(0, 240, 255, 0.08);
  border: 1px solid rgba(0, 240, 255, 0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 50px;
}

.hero-description {
  font-size: 1.08rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

/* 3D Quick Metrics Grid */
.metrics-grid-3d {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.metric-card-3d {
  background: var(--glass-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1rem 0.9rem;
  text-align: center;
  position: relative;
  box-shadow:
    0 8px 24px rgba(0, 0, 0, 0.1),
    0 1px 0 rgba(255, 255, 255, 0.1) inset;
  transform-style: preserve-3d;
  cursor: pointer;
  transition: border-color 0.3s ease;
}

.metric-card-3d:hover {
  border-color: var(--accent);
}

.metric-val {
  display: block;
  font-size: 1.7rem;
  font-weight: 800;
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.2;
  transform: translateZ(18px);
}

.metric-lbl {
  display: block;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin-top: 0.25rem;
  transform: translateZ(12px);
}

/* Location */
.location-3d {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 2rem;
  font-size: 0.95rem;
  color: var(--text-primary);
  font-weight: 500;
}

.loc-icon-bubble {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  font-size: 0.9rem;
}

/* 3D CTA Buttons */
.cta-group-3d {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
}

.btn-3d {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1.85rem;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 700;
  font-family: 'Plus Jakarta Sans', sans-serif;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  overflow: hidden;
  border: none;
}

.btn-primary-3d {
  background: var(--accent-gradient);
  color: #fff !important;
  box-shadow:
    0 10px 25px rgba(0, 240, 255, 0.35),
    0 2px 0 rgba(255, 255, 255, 0.3) inset;
}

.btn-primary-3d:hover {
  transform: translateY(-4px) scale(1.03);
  box-shadow:
    0 16px 35px rgba(112, 0, 255, 0.45),
    0 0 25px rgba(0, 240, 255, 0.5);
}

.btn-primary-3d:active {
  transform: translateY(-1px) scale(0.99);
}

.btn-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.35),
    transparent
  );
  transform: skewX(-20deg);
  animation: btnShine 4s infinite;
}

@keyframes btnShine {
  0%, 60% {
    left: -100%;
  }
  100% {
    left: 200%;
  }
}

.btn-secondary-3d {
  background: var(--glass-bg);
  color: var(--text-primary) !important;
  border: 1.5px solid var(--border);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.btn-secondary-3d:hover {
  border-color: var(--accent);
  color: var(--accent) !important;
  transform: translateY(-4px) scale(1.03);
  box-shadow: 0 10px 25px rgba(0, 240, 255, 0.2);
}

/* ======================================================== */
/* RIGHT: 3D Holographic Stage with Concentric Gyroscope Rings */
/* ======================================================== */
.hero-hologram-stage {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 460px;
  min-height: 520px;
  perspective: 1200px;
}

/* Concentric 3D Gyroscope Rings */
.gyro-ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  border-style: solid;
  transform-style: preserve-3d;
}

.gyro-ring-1 {
  width: 440px;
  height: 440px;
  border-width: 1.5px;
  border-color: rgba(0, 240, 255, 0.25);
  animation: gyroSpin1 18s linear infinite;
  box-shadow: 0 0 20px rgba(0, 240, 255, 0.15);
}

.gyro-ring-2 {
  width: 480px;
  height: 480px;
  border-width: 1px;
  border-style: dashed;
  border-color: rgba(112, 0, 255, 0.3);
  animation: gyroSpin2 24s linear infinite reverse;
}

.gyro-ring-3 {
  width: 380px;
  height: 380px;
  border-width: 1.5px;
  border-color: rgba(56, 189, 248, 0.18);
  animation: gyroSpin3 20s linear infinite;
}

@keyframes gyroSpin1 {
  0% {
    transform: rotateX(65deg) rotateY(15deg) rotateZ(0deg);
  }
  100% {
    transform: rotateX(65deg) rotateY(15deg) rotateZ(360deg);
  }
}

@keyframes gyroSpin2 {
  0% {
    transform: rotateX(55deg) rotateY(-25deg) rotateZ(0deg);
  }
  100% {
    transform: rotateX(55deg) rotateY(-25deg) rotateZ(360deg);
  }
}

@keyframes gyroSpin3 {
  0% {
    transform: rotateX(75deg) rotateY(0deg) rotateZ(0deg);
  }
  100% {
    transform: rotateX(75deg) rotateY(0deg) rotateZ(360deg);
  }
}

/* Holo Pedestal Base Glow */
.holo-pedestal {
  position: absolute;
  bottom: 0px;
  width: 320px;
  height: 60px;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    rgba(0, 240, 255, 0.35) 0%,
    rgba(112, 0, 255, 0.2) 45%,
    transparent 70%
  );
  filter: blur(15px);
  transform: rotateX(70deg);
  pointer-events: none;
  animation: pedestalPulse 4s ease-in-out infinite alternate;
}

@keyframes pedestalPulse {
  0% {
    opacity: 0.6;
    transform: rotateX(70deg) scale(0.95);
  }
  100% {
    opacity: 1;
    transform: rotateX(70deg) scale(1.1);
  }
}

/* 3D Interactive Avatar Card */
.avatar-card-3d {
  position: relative;
  width: 100%;
  max-width: 360px;
  border-radius: 28px;
  padding: 12px;
  background: var(--glass-bg);
  border: 1px solid var(--border);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow:
    0 25px 60px rgba(0, 0, 0, 0.35),
    0 0 35px rgba(0, 240, 255, 0.15),
    0 1px 0 rgba(255, 255, 255, 0.15) inset;
  transform-style: preserve-3d;
  cursor: grab;
  z-index: 5;
}

/* Hologram Laser Scanline */
.holo-scanline {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(0, 240, 255, 0.8) 50%,
    transparent 100%
  );
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.9);
  border-radius: 4px;
  pointer-events: none;
  z-index: 15;
  animation: scanlineMove 4.5s ease-in-out infinite;
  opacity: 0.7;
}

@keyframes scanlineMove {
  0% {
    top: 5%;
    opacity: 0;
  }
  15% {
    opacity: 0.85;
  }
  85% {
    opacity: 0.85;
  }
  100% {
    top: 92%;
    opacity: 0;
  }
}

/* Avatar Frame & Depth Glow */
.avatar-frame-3d {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  transform: translateZ(25px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
}

.avatar-photo {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 20px;
  transition: transform 0.4s ease;
}

.avatar-depth-glow {
  position: absolute;
  inset: 0;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: inset 0 0 30px rgba(0, 240, 255, 0.12);
  pointer-events: none;
}

/* 3D Floating Tech Badges */
.holo-badge {
  position: absolute;
  z-index: 20;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 0.95rem;
  border-radius: 50px;
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border);
  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.22),
    0 0 18px rgba(0, 240, 255, 0.15),
    0 1px 0 rgba(255, 255, 255, 0.2) inset;
  transform-style: preserve-3d;
  cursor: pointer;
  user-select: none;
  transition:
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.holo-badge:hover {
  transform: translateZ(85px) scale(1.12) !important;
  border-color: var(--accent);
  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.35),
    0 0 30px rgba(0, 240, 255, 0.5);
}

.badge-icon {
  width: 22px;
  height: 22px;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.25));
  transform: translateZ(15px);
}

.badge-text {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'Plus Jakarta Sans', sans-serif;
  letter-spacing: 0.2px;
  transform: translateZ(15px);
}

/* 3D Space Coordinates around Avatar */
.badge-dotnet {
  top: 5%;
  left: -14%;
  transform: translateZ(55px);
}

.badge-laravel {
  top: 32%;
  left: -18%;
  transform: translateZ(65px);
}

.badge-ts {
  top: 59%;
  left: -18%;
  transform: translateZ(70px);
}

.badge-node {
  bottom: 8%;
  left: -13%;
  transform: translateZ(55px);
}

.badge-kafka {
  top: 5%;
  right: -14%;
  transform: translateZ(65px);
}

.badge-nestjs {
  top: 32%;
  right: -17%;
  transform: translateZ(60px);
}

.badge-vue {
  top: 59%;
  right: -16%;
  transform: translateZ(75px);
}

.badge-docker {
  bottom: 8%;
  right: -13%;
  transform: translateZ(60px);
}

.badge-postgres {
  bottom: -5%;
  left: 28%;
  transform: translateZ(75px);
}

/* Floating Animation Keyframes */
.float-slow {
  animation: floatSlow 5.5s ease-in-out infinite;
}

.float-medium {
  animation: floatMed 4.5s ease-in-out infinite 0.7s;
}

.float-fast {
  animation: floatFast 4s ease-in-out infinite 1.2s;
}

.float-slow-alt {
  animation: floatSlowAlt 5s ease-in-out infinite 1.8s;
}

.float-medium-alt {
  animation: floatMedAlt 4.8s ease-in-out infinite 2.3s;
}

.float-fast-alt {
  animation: floatFastAlt 4.2s ease-in-out infinite 0.5s;
}

@keyframes floatSlow {
  0%, 100% {
    transform: translateZ(55px) translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateZ(55px) translateY(-10px) rotate(2deg);
  }
}

@keyframes floatMed {
  0%, 100% {
    transform: translateZ(65px) translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateZ(65px) translateY(-12px) rotate(-2deg);
  }
}

@keyframes floatFast {
  0%, 100% {
    transform: translateZ(75px) translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateZ(75px) translateY(-14px) rotate(1.5deg);
  }
}

@keyframes floatSlowAlt {
  0%, 100% {
    transform: translateZ(60px) translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateZ(60px) translateY(10px) rotate(-1.5deg);
  }
}

@keyframes floatMedAlt {
  0%, 100% {
    transform: translateZ(70px) translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateZ(70px) translateY(12px) rotate(2deg);
  }
}

@keyframes floatFastAlt {
  0%, 100% {
    transform: translateZ(55px) translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateZ(55px) translateY(-11px) rotate(-2deg);
  }
}

/* ======================================================== */
/* Responsive Breakpoints */
/* ======================================================== */
@media (max-width: 1100px) {
  .hero {
    gap: 2.5rem;
  }
  .hero-hologram-stage {
    max-width: 400px;
  }
  .gyro-ring-1 {
    width: 380px;
    height: 380px;
  }
  .gyro-ring-2 {
    width: 420px;
    height: 420px;
  }
  .gyro-ring-3 {
    width: 340px;
    height: 340px;
  }
}

@media (max-width: 992px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }
  .hero-content {
    max-width: 100%;
    order: 2;
  }
  .hero-hologram-stage {
    order: 1;
    margin: 1.5rem auto 3rem;
  }
  .hero-position {
    justify-content: center;
  }
  .location-3d {
    justify-content: center;
  }
  .cta-group-3d {
    justify-content: center;
  }
  .status-pill-3d {
    margin: 0 auto 1.5rem;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 1.5rem 1rem 3.5rem;
  }
  .metrics-grid-3d {
    gap: 0.65rem;
  }
  .metric-card-3d {
    padding: 0.75rem 0.5rem;
  }
  .metric-val {
    font-size: 1.35rem;
  }
  .metric-lbl {
    font-size: 0.7rem;
  }
  .hero-hologram-stage {
    max-width: 310px;
    min-height: 420px;
  }
  .avatar-card-3d {
    max-width: 270px;
    padding: 8px;
  }
  .gyro-ring-1 {
    width: 290px;
    height: 290px;
  }
  .gyro-ring-2 {
    width: 320px;
    height: 320px;
  }
  .gyro-ring-3 {
    width: 260px;
    height: 260px;
  }
  .holo-badge {
    padding: 0.3rem 0.58rem;
    gap: 0.32rem;
  }
  .badge-icon {
    width: 16px;
    height: 16px;
  }
  .badge-text {
    font-size: 0.7rem;
  }
  .badge-dotnet {
    top: 3%;
    left: -7%;
  }
  .badge-laravel {
    top: 30%;
    left: -9%;
  }
  .badge-ts {
    top: 58%;
    left: -9%;
  }
  .badge-node {
    bottom: 8%;
    left: -7%;
  }
  .badge-kafka {
    top: 3%;
    right: -7%;
  }
  .badge-nestjs {
    top: 30%;
    right: -9%;
  }
  .badge-vue {
    top: 58%;
    right: -9%;
  }
  .badge-docker {
    bottom: 8%;
    right: -7%;
  }
  .badge-postgres {
    bottom: -5%;
    left: 24%;
  }
}
</style>
