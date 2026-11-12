<template>
  <section id="about" class="about">
    <div class="section-header-3d" data-aos="fade-down" data-aos-duration="1000">
      <span class="section-eyebrow">Discover My Journey</span>
      <h2>Curious about me? Here you have it:</h2>
      <div class="header-divider-3d"></div>
    </div>

    <div class="about-content">
      <!-- LEFT: 3D Holographic Image Deck -->
      <div class="about-image-wrapper" data-aos="zoom-in-right" data-aos-duration="1200">
        <div class="about-card-3d" ref="aboutCardRef">
          <div class="about-photo-frame">
            <img
              src="/img/my-img/me-4.JPG"
              alt="Ravy Reaksmey - Senior Software Developer"
              class="about-img"
            />
            <div class="photo-overlay-3d"></div>
          </div>

          <!-- 3D Floating Achievement Badge -->
          <div class="about-badge-3d">
            <div class="badge-icon-box">
              <i class="fas fa-code-branch"></i>
            </div>
            <div>
              <span class="badge-title">4+ Years</span>
              <span class="badge-subtitle">Engineering Scale</span>
            </div>
          </div>

          <!-- Secondary Tech Pill Floating in 3D -->
          <div class="about-badge-secondary">
            <i class="fas fa-cubes"></i>
            <span>Clean Architecture</span>
          </div>
        </div>
      </div>

      <!-- RIGHT: Text & 3D Engineering Highlights -->
      <div class="about-text-content" data-aos="fade-left" data-aos-duration="1200">
        <p class="about-lead">
          I am a <strong>Senior Software Developer</strong> with over 4+ years of professional
          engineering experience architecting, developing, and deploying resilient web applications
          and distributed systems. What began as curiosity has evolved into an uncompromising
          commitment to clean architecture, high throughput, and fault-tolerant system design.
        </p>

        <p>
          Throughout my career, I have specialized in building core microservices, event-driven
          architectures (Apache Kafka), real-time streaming systems, and scalable cloud solutions
          across .NET, NestJS, and modern frontend ecosystems. I approach software engineering with
          precision and rigor—ensuring systems are resilient, maintainable, and built for mission-critical scale.
        </p>

        <!-- 3D Engineering Pillars -->
        <div class="pillars-grid-3d">
          <div class="pillar-card-3d" ref="pillar1">
            <div class="pillar-icon">
              <i class="fas fa-layer-group"></i>
            </div>
            <div class="pillar-info">
              <h4>Resilient Microservices</h4>
              <p>Clean Architecture, CQRS & Domain-Driven Design</p>
            </div>
          </div>

          <div class="pillar-card-3d" ref="pillar2">
            <div class="pillar-icon">
              <i class="fas fa-bolt"></i>
            </div>
            <div class="pillar-info">
              <h4>Event-Driven Systems</h4>
              <p>Apache Kafka, Debezium CDC & SignalR</p>
            </div>
          </div>

          <div class="pillar-card-3d" ref="pillar3">
            <div class="pillar-icon">
              <i class="fas fa-shield-alt"></i>
            </div>
            <div class="pillar-info">
              <h4>High-Scale Reliability</h4>
              <p>Redis caching, automated ETL & zero data loss</p>
            </div>
          </div>
        </div>

        <!-- 3D Interests Capsules -->
        <div class="interests-container">
          <h3 class="interests-title">Things I enjoy outside engineering:</h3>
          <div class="interests-grid-3d">
            <div
              class="interest-pill-3d"
              v-for="(interest, index) in interests"
              :key="index"
              :style="{ animationDelay: `${index * 120}ms` }"
            >
              <span class="interest-emoji">{{ interest.icon }}</span>
              <span class="interest-name">{{ interest.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { init3dTilt } from '@/utils/tilt3d'

const aboutCardRef = ref<HTMLElement | null>(null)
const pillar1 = ref<HTMLElement | null>(null)
const pillar2 = ref<HTMLElement | null>(null)
const pillar3 = ref<HTMLElement | null>(null)

let cleanups: (() => void)[] = []

onMounted(() => {
  if (aboutCardRef.value) {
    cleanups.push(
      init3dTilt(aboutCardRef.value, {
        maxTilt: 14,
        perspective: 1000,
        scale: 1.02,
        speed: 0.12,
      })
    )
  }

  const pillars = [pillar1.value, pillar2.value, pillar3.value]
  pillars.forEach((p) => {
    if (p) {
      cleanups.push(
        init3dTilt(p, {
          maxTilt: 10,
          perspective: 800,
          scale: 1.04,
          speed: 0.14,
        })
      )
    }
  })
})

onUnmounted(() => {
  cleanups.forEach((c) => c())
})

const interests = ref([
  { icon: '🏋️', label: 'Hitting the gym' },
  { icon: '🎮', label: 'Playing video games' },
  { icon: '🧠', label: 'Solving problems' },
  { icon: '🎬', label: 'Watching movies' },
  { icon: '✈️', label: 'Traveling' },
  { icon: '📚', label: 'Reading books' },
])
</script>

<style scoped>
.about {
  padding: 6rem 1.5rem;
  position: relative;
  z-index: 1;
  max-width: 1240px;
  margin: 0 auto;
}

/* 3D Section Header */
.section-header-3d {
  text-align: center;
  margin-bottom: 4rem;
}

.section-eyebrow {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.5rem;
}

.section-header-3d h2 {
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 800;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.75rem;
}

.header-divider-3d {
  width: 60px;
  height: 4px;
  background: var(--accent-gradient);
  margin: 0 auto;
  border-radius: 4px;
  box-shadow: 0 0 12px var(--accent);
}

/* About Layout */
.about-content {
  display: flex;
  align-items: center;
  gap: 4.5rem;
}

/* 3D Photo Deck */
.about-image-wrapper {
  flex: 1;
  display: flex;
  justify-content: center;
  perspective: 1100px;
}

.about-card-3d {
  position: relative;
  width: 100%;
  max-width: 420px;
  border-radius: 28px;
  padding: 14px;
  background: var(--glass-bg);
  border: 1px solid var(--border);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow:
    0 25px 50px rgba(0, 0, 0, 0.3),
    0 0 35px rgba(112, 0, 255, 0.15),
    0 1px 0 rgba(255, 255, 255, 0.15) inset;
  transform-style: preserve-3d;
  cursor: grab;
}

.about-photo-frame {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  transform: translateZ(25px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
}

.about-img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 18px;
  transition: transform 0.5s ease;
}

.photo-overlay-3d {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  pointer-events: none;
}

/* 3D Floating Achievement Badge */
.about-badge-3d {
  position: absolute;
  bottom: -20px;
  right: -15px;
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 0.8rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.25),
    0 0 25px rgba(0, 240, 255, 0.25);
  transform: translateZ(65px);
  z-index: 10;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.about-badge-3d:hover {
  transform: translateZ(85px) scale(1.08);
  border-color: var(--accent);
}

.badge-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--accent-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.15rem;
  box-shadow: 0 4px 15px rgba(0, 240, 255, 0.4);
}

.badge-title {
  display: block;
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--text-primary);
  font-family: 'Plus Jakarta Sans', sans-serif;
  line-height: 1.2;
}

.badge-subtitle {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
}

/* Secondary Floating Badge */
.about-badge-secondary {
  position: absolute;
  top: -15px;
  left: -15px;
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border);
  border-radius: 50px;
  padding: 0.45rem 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--accent);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  transform: translateZ(55px);
  z-index: 10;
}

/* Text Content */
.about-text-content {
  flex: 1.25;
}

.about-lead {
  font-size: 1.15rem;
  line-height: 1.8;
  color: var(--text-primary);
  margin-bottom: 1.2rem;
}

.about-text-content p {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

/* 3D Pillars Grid */
.pillars-grid-3d {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
}

.pillar-card-3d {
  background: var(--bg-tertiary);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 1.1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transform-style: preserve-3d;
  box-shadow:
    0 8px 24px rgba(0, 0, 0, 0.08),
    0 1px 0 rgba(255, 255, 255, 0.08) inset;
  cursor: pointer;
  transition:
    border-color 0.3s ease,
    background 0.3s ease;
}

.pillar-card-3d:hover {
  border-color: var(--accent);
  background: var(--glass-bg);
}

.pillar-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  font-size: 1.2rem;
  flex-shrink: 0;
  transform: translateZ(16px);
}

.pillar-info h4 {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 0.2rem 0;
  transform: translateZ(14px);
}

.pillar-info p {
  font-size: 0.78rem !important;
  color: var(--text-secondary);
  margin: 0 !important;
  line-height: 1.4 !important;
  transform: translateZ(10px);
}

/* Interests */
.interests-container {
  margin-top: 2.5rem;
}

.interests-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.interests-grid-3d {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.interest-pill-3d {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 1.2rem;
  border-radius: 50px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.interest-pill-3d:hover {
  background: var(--glass-bg);
  border-color: var(--accent);
  transform: translateY(-4px) scale(1.05);
  box-shadow:
    0 10px 25px rgba(0, 0, 0, 0.15),
    0 0 15px rgba(0, 240, 255, 0.25);
}

.interest-emoji {
  font-size: 1.15rem;
}

.interest-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
}

/* Responsive */
@media (max-width: 1024px) {
  .about-content {
    flex-direction: column;
    gap: 3.5rem;
  }
  .about-image-wrapper {
    width: 100%;
  }
}

@media (max-width: 640px) {
  .about {
    padding: 4rem 1rem;
  }
  .about-badge-3d {
    bottom: -15px;
    right: 0;
    padding: 0.6rem 0.9rem;
  }
  .about-badge-secondary {
    top: -10px;
    left: 0;
  }
  .pillars-grid-3d {
    grid-template-columns: 1fr;
  }
}
</style>
