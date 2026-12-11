<template>
  <section id="projects" class="projects">
    <div class="section-header-3d" data-aos="fade-down" data-aos-duration="1000">
      <span class="section-eyebrow">Production Portfolio</span>
      <h2>Featured Engineering Projects</h2>
      <div class="header-divider-3d"></div>
      <p class="section-subtitle">
        Architectural highlights from microservices platforms, real-time dispatch systems, and enterprise portals.
      </p>
    </div>

    <!-- 3D Project Cards List -->
    <div class="project-cards-container">
      <div
        v-for="(project, index) in projects"
        :key="project.title"
        :class="[
          'project-card-3d',
          { reverse: index % 2 === 1, 'is-mobile-project': project.isMobileMockup },
        ]"
        :ref="(el) => setProjectRef(el as HTMLElement, index)"
        data-aos="fade-up"
        :data-aos-delay="index * 120"
      >
        <!-- Project 3D Visual Stage -->
        <div class="project-visual-stage" :class="{ 'is-mobile-stage': project.isMobileMockup }">
          <!-- CASE 1: Mobile App Screen Chassis (DurianX) -->
          <div
            v-if="project.isMobileMockup"
            class="phone-chassis-3d"
            @click="openLightbox(project)"
            role="button"
            tabindex="0"
            :title="'Click to view full mobile screen: ' + project.title"
          >
            <!-- Mobile Dynamic Island & Speaker Bar -->
            <div class="phone-island">
              <span class="island-camera"></span>
              <span class="island-speaker"></span>
            </div>

            <!-- Full Mobile Screen Image (Uncropped 100% visible) -->
            <div class="phone-screen-container">
              <img :src="project.image" :alt="project.title" class="phone-full-img" />
            </div>

            <!-- 3D Glass Light Reflection -->
            <div class="phone-reflection"></div>

            <!-- Click to expand hint pill -->
            <div class="view-full-pill">
              <i class="fas fa-expand-alt"></i>
              <span>Full Preview</span>
            </div>
          </div>

          <!-- CASE 2: Standard Logo / Portal Preview Card -->
          <div
            v-else
            class="mockup-frame-3d logo-frame-3d"
            @click="openLightbox(project)"
            role="button"
            tabindex="0"
            :title="'Click to view preview: ' + project.title"
          >
            <div class="logo-inner-stage">
              <img :src="project.image" :alt="project.title" class="project-logo-img" />
            </div>
            <div class="mockup-glass-rim"></div>
            <div class="view-full-pill">
              <i class="fas fa-expand-alt"></i>
              <span>Preview</span>
            </div>
          </div>

          <!-- 3D Floating Badge -->
          <div v-if="project.isNew" class="project-badge-3d">
            <i class="fas fa-crown"></i>
            <span>FLAGSHIP ARCHITECTURE</span>
          </div>
          <div v-else class="project-badge-3d badge-prod">
            <i class="fas fa-check-circle"></i>
            <span>PRODUCTION</span>
          </div>
        </div>

        <!-- Project Details & Tech Stack -->
        <div class="project-info-3d">
          <h3 class="project-title">{{ project.title }}</h3>

          <div class="project-desc-text" v-html="project.description"></div>

          <!-- 3D Tech Tags Pill Matrix -->
          <div class="project-tags-3d">
            <span v-for="tag in project.tags" :key="tag" class="tech-tag-pill">
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox Modal for Full View (especially DurianX full mobile screen) -->
    <Teleport to="body">
      <Transition name="lightbox-anim">
        <div v-if="lightboxProject" class="lightbox-backdrop" @click="closeLightbox">
          <div class="lightbox-modal" @click.stop>
            <div class="lightbox-header">
              <div class="lightbox-title-box">
                <span class="lightbox-eyebrow">Full Screen Preview</span>
                <h4>{{ lightboxProject.title }}</h4>
              </div>
              <button
                class="lightbox-close-btn"
                @click="closeLightbox"
                aria-label="Close preview modal"
              >
                <i class="fas fa-times"></i>
              </button>
            </div>

            <div
              class="lightbox-body"
              :class="{ 'is-mobile-preview': lightboxProject.isMobileMockup }"
            >
              <img
                :src="lightboxProject.image"
                :alt="lightboxProject.title"
                class="lightbox-img"
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { init3dTilt } from '@/utils/tilt3d'

interface ProjectItem {
  title: string
  image: string
  description: string
  tags: string[]
  isNew: boolean
  isMobileMockup?: boolean
}

const projectRefs = ref<HTMLElement[]>([])
let cleanups: (() => void)[] = []

const setProjectRef = (el: HTMLElement | null, idx: number) => {
  if (el) projectRefs.value[idx] = el
}

// Lightbox modal state
const lightboxProject = ref<ProjectItem | null>(null)

const openLightbox = (project: ProjectItem) => {
  lightboxProject.value = project
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxProject.value = null
  document.body.style.overflow = ''
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && lightboxProject.value) {
    closeLightbox()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  nextTick(() => {
    projectRefs.value.forEach((el) => {
      if (el) {
        cleanups.push(
          init3dTilt(el, {
            maxTilt: 6,
            perspective: 1200,
            scale: 1.015,
            speed: 0.1,
          })
        )
      }
    })
  })
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
  cleanups.forEach((c) => c())
})

const projects: ProjectItem[] = [
  {
    title: 'DurianX Ecosystem (Consumer, Driver & Merchant Apps)',
    image: '/img/project-logo/durainx/durain-consumer-app.jpg',
    isMobileMockup: true,
    description:
      'Comprehensive on-demand multi-service platform powering the <b>Consumer App</b>, <b>Driver App</b>, and <b>Merchant App</b>. <i>(Responsible for Backend Architecture & Modular Admin Portals)</i>.<br><br>' +
      '• <b>Core Microservices:</b> Architected 10+ decoupled services (.NET 8, Clean Architecture, CQRS) for Orders, Express, Delivery Dispatch, Rider, Merchant, Wallet, Identity, OTP, Files, Call, Notification, and Rating.<br>' +
      '• <b>Real-Time Dispatch:</b> Engineered live driver tracking, geofencing, and automated dispatch using Redis GeoSets, PostgreSQL/PostGIS, and SignalR WebSockets.<br>' +
      '• <b>Event-Driven CDC:</b> Implemented multi-service synchronization with Apache Kafka and Debezium CDC to prevent dual-write issues.<br>' +
      '• <b>Automated Workflows:</b> Built batch workflows with Apache Airflow and integrated ERPNext REST APIs for ledger reconciliation.<br>' +
      '• <b>Admin Portals:</b> Built modular portals (Sales, Merchant, Operations) with Vue 3, TypeScript, PrimeVue, and Tailwind CSS.',
    tags: [
      '.NET 8',
      'Clean Architecture',
      'CQRS',
      'Apache Kafka',
      'Debezium CDC',
      'PostgreSQL / PostGIS',
      'Redis GeoSets',
      'SignalR',
      'Apache Airflow',
      'Vue 3',
      'TypeScript',
      'Tailwind CSS',
    ],
    isNew: true,
  },
  {
    title: 'MOREA Web Portal',
    image: '/img/project-logo/morea.png',
    isMobileMockup: false,
    description:
      'Centralized sales and operations management system designed to track and control activities across multiple depots and enterprise corporations.<br><br>' +
      '• Real-time monitoring of salesman visits, inventory levels, purchases, and multi-depot sales workflows.<br>' +
      '• Full-stack management system developed with NestJS, Vue 3, TypeScript, and Redis caching for high concurrency and sub-second report generation.<br>' +
      '• Granular role-based access control (RBAC), activity audit logging, and automated Firebase push alerts.',
    tags: [
      'NestJS',
      'Vue 3',
      'TypeScript',
      'PostgreSQL',
      'Sequelize',
      'Redis',
      'JWT',
      'Swagger',
      'Firebase',
      'Tailwind CSS',
    ],
    isNew: false,
  },
  {
    title: 'AIA Cambodia Life Insurance Portal',
    image: '/img/project-logo/aia.png',
    isMobileMockup: false,
    description:
      'Comprehensive life insurance policy management and claims processing portal for AIA Cambodia.<br><br>' +
      '• Streamlined policy workflows, agent operations, customer record verification, and claims handling.<br>' +
      '• Engineered high-performance backend modules in ASP.NET and SQL Server with robust security auditing and Swagger documentation.<br>' +
      '• Continuous production maintenance, automated security testing, and database query optimization.',
    tags: ['ASP.NET', 'SQL Server', 'Vue.js', 'TypeScript', 'Swagger', 'REST API'],
    isNew: false,
  },
  {
    title: 'Active People Microfinance System',
    image: '/img/project-logo/ap.png',
    isMobileMockup: false,
    description:
      'Field survey and data collection platform for microfinance loan applications across Cambodia.<br><br>' +
      '• Automated data gathering and validation workflows for loan officers, enhancing credit evaluation accuracy.<br>' +
      '• Developed with Laravel, PostgreSQL, and jQuery with offline-resilient submission caching and validation rules.',
    tags: ['Laravel', 'PostgreSQL', 'jQuery', 'Bootstrap', 'REST API'],
    isNew: false,
  },
  {
    title: 'Discover Laos Travel Platform',
    image: '/img/project-logo/discoverLaos.png',
    isMobileMockup: false,
    description:
      'Web-based travel destination booking and hospitality ecosystem connecting regional tourists with curated tours.<br><br>' +
      '• Centralized admin tools for tour package inventories, reservation lifecycle, and multi-currency billing.<br>' +
      '• Built with responsive UI and optimized database querying for smooth booking experiences.',
    tags: ['Laravel', 'PostgreSQL', 'JavaScript', 'Bootstrap', 'REST API'],
    isNew: false,
  },
  {
    title: 'MLMUPC Exam Management System',
    image: '/img/project-logo/mlmupc.png',
    isMobileMockup: false,
    description:
      'End-to-end examination management system for the Ministry of Land Management, Urban Planning and Construction.<br><br>' +
      '• Student candidate registration, automated exam room assignment, and cryptographic QR code check-in.<br>' +
      '• Score tabulation, automated rank generation, and public exam announcement portal ensuring transparency and zero errors.',
    tags: ['ASP.NET', 'PostgreSQL', 'Vue.js', 'TypeScript', 'QR Engine', 'Swagger'],
    isNew: false,
  },
]
</script>

<style scoped>
.projects {
  padding: 6rem 1.5rem;
  max-width: 1240px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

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
  margin: 0 auto 1.25rem;
  border-radius: 4px;
  box-shadow: 0 0 12px var(--accent);
}

.section-subtitle {
  max-width: 620px;
  margin: 0 auto;
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

/* 3D Project Cards Container */
.project-cards-container {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

/* 3D Project Card */
.project-card-3d {
  display: flex;
  align-items: center;
  gap: 3.5rem;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
  border-radius: 28px;
  padding: 2.25rem;
  transform-style: preserve-3d;
  box-shadow:
    0 20px 45px rgba(0, 0, 0, 0.15),
    0 1px 0 rgba(255, 255, 255, 0.1) inset;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.project-card-3d:hover {
  border-color: var(--accent);
  box-shadow:
    0 25px 60px rgba(0, 0, 0, 0.25),
    0 0 35px rgba(0, 240, 255, 0.18);
}

.project-card-3d.reverse {
  flex-direction: row-reverse;
}

/* Align mobile project card nicely */
.project-card-3d.is-mobile-project {
  align-items: center;
}

/* Visual Stage */
.project-visual-stage {
  flex: 1;
  position: relative;
  transform-style: preserve-3d;
  display: flex;
  justify-content: center;
  align-items: center;
}

.project-visual-stage.is-mobile-stage {
  max-width: 320px;
  margin: 0 auto;
}

/* ======================================================== */
/* 3D Smartphone Chassis for DurianX Mobile Screen */
/* ======================================================== */
.phone-chassis-3d {
  position: relative;
  width: 100%;
  max-width: 275px;
  aspect-ratio: 591 / 1280;
  border-radius: 42px;
  background: #080d1a;
  border: 7px solid #1e293b;
  outline: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow:
    0 25px 60px rgba(0, 0, 0, 0.45),
    0 0 30px rgba(0, 240, 255, 0.22),
    inset 0 0 0 1px rgba(255, 255, 255, 0.25);
  transform: translateZ(30px);
  cursor: pointer;
  overflow: hidden;
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.4s ease,
    border-color 0.4s ease;
}

.project-card-3d:hover .phone-chassis-3d {
  transform: translateZ(45px) scale(1.02);
  border-color: #334155;
  box-shadow:
    0 30px 70px rgba(0, 0, 0, 0.55),
    0 0 40px rgba(0, 240, 255, 0.35);
}

/* Dynamic Island / Speaker */
.phone-island {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 76px;
  height: 18px;
  border-radius: 20px;
  background: #000000;
  z-index: 25;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
}

.island-camera {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #0f172a;
  border: 1.5px solid #1e293b;
  box-shadow: inset 0 0 3px #0284c7;
}

.island-speaker {
  width: 30px;
  height: 3px;
  border-radius: 3px;
  background: #1e293b;
}

/* Full Screen Container (No cropping!) */
.phone-screen-container {
  width: 100%;
  height: 100%;
  border-radius: 34px;
  overflow: hidden;
  background: #020617;
  display: flex;
  align-items: center;
  justify-content: center;
}

.phone-full-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: top center;
  display: block;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.phone-chassis-3d:hover .phone-full-img {
  transform: scale(1.03);
}

/* Phone Glass Reflection */
.phone-reflection {
  position: absolute;
  inset: 0;
  border-radius: 34px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.22) 0%,
    rgba(255, 255, 255, 0.05) 30%,
    transparent 50%
  );
  pointer-events: none;
  z-index: 10;
}

/* View Full Expand Pill */
.view-full-pill {
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  opacity: 0;
  visibility: hidden;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1rem;
  border-radius: 50px;
  background: rgba(3, 0, 20, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--accent);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 700;
  font-family: 'Plus Jakarta Sans', sans-serif;
  box-shadow: 0 4px 20px rgba(0, 240, 255, 0.4);
  z-index: 30;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  white-space: nowrap;
}

.phone-chassis-3d:hover .view-full-pill,
.logo-frame-3d:hover .view-full-pill {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}

/* ======================================================== */
/* Standard Logo Frame */
/* ======================================================== */
.logo-frame-3d {
  position: relative;
  width: 100%;
  max-width: 420px;
  border-radius: 20px;
  overflow: hidden;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.25),
    0 1px 0 rgba(255, 255, 255, 0.1) inset;
  transform: translateZ(25px);
  cursor: pointer;
  transition: transform 0.4s ease;
}

.project-card-3d:hover .logo-frame-3d {
  transform: translateZ(35px) scale(1.02);
}

.logo-inner-stage {
  padding: 2.5rem 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 250px;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.04) 0%, transparent 70%);
}

.project-logo-img {
  max-width: 220px;
  max-height: 180px;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.25));
  transition: transform 0.5s ease;
}

.logo-frame-3d:hover .project-logo-img {
  transform: scale(1.08);
}

.mockup-glass-rim {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  pointer-events: none;
}

/* 3D Floating Badge */
.project-badge-3d {
  position: absolute;
  top: -12px;
  left: 20px;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  border-radius: 50px;
  background: var(--accent-gradient);
  color: #fff;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.8px;
  box-shadow: 0 8px 20px rgba(0, 240, 255, 0.4);
  transform: translateZ(55px);
  z-index: 40;
}

.badge-prod {
  background: linear-gradient(135deg, #059669 0%, #10b981 100%);
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.35);
}

/* Info Section */
.project-info-3d {
  flex: 1.25;
  transform: translateZ(20px);
}

.project-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 1rem;
  line-height: 1.3;
}

.project-desc-text {
  font-size: 0.98rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

:deep(b),
:deep(strong) {
  color: var(--text-primary);
  font-weight: 600;
}

/* 3D Tech Tags */
.project-tags-3d {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.5rem;
  transform: translateZ(15px);
}

.tech-tag-pill {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent);
  background: rgba(0, 240, 255, 0.08);
  border: 1px solid rgba(0, 240, 255, 0.2);
  padding: 0.35rem 0.85rem;
  border-radius: 50px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  transition: all 0.25s ease;
}

.tech-tag-pill:hover {
  background: var(--accent-gradient);
  color: #fff;
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.3);
}

/* ======================================================== */
/* Lightbox Modal (Full image preview) */
/* ======================================================== */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  cursor: zoom-out;
}

.lightbox-modal {
  background: var(--glass-bg);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border: 1px solid var(--border);
  border-radius: 24px;
  width: 100%;
  max-width: 650px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6);
  cursor: default;
}

.lightbox-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--border);
  background: var(--bg-tertiary);
}

.lightbox-title-box {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.lightbox-eyebrow {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--accent);
  letter-spacing: 1px;
}

.lightbox-title-box h4 {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.lightbox-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--glass-bg);
  border: 1px solid var(--border);
  color: var(--text-primary);
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
}

.lightbox-close-btn:hover {
  background: var(--accent-gradient);
  color: #fff;
  border-color: transparent;
  transform: rotate(90deg);
}

.lightbox-body {
  padding: 1.5rem;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-body.is-mobile-preview {
  max-height: calc(90vh - 80px);
}

.lightbox-img {
  max-width: 100%;
  max-height: 75vh;
  object-fit: contain;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

/* Lightbox Transition Animation */
.lightbox-anim-enter-active,
.lightbox-anim-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.lightbox-anim-enter-from,
.lightbox-anim-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

/* ======================================================== */
/* Responsive Breakpoints */
/* ======================================================== */
@media (max-width: 1024px) {
  .project-card-3d,
  .project-card-3d.reverse {
    flex-direction: column;
    gap: 2.25rem;
    padding: 1.75rem;
  }
  .project-visual-stage {
    width: 100%;
  }
  .phone-chassis-3d {
    max-width: 260px;
  }
  .logo-frame-3d {
    max-width: 100%;
  }
  .logo-inner-stage {
    min-height: 200px;
  }
}

@media (max-width: 640px) {
  .projects {
    padding: 4rem 1rem;
  }
  .project-card-3d {
    padding: 1.25rem;
  }
  .phone-chassis-3d {
    max-width: 240px;
    border-radius: 36px;
    border-width: 5px;
  }
  .phone-island {
    width: 65px;
    height: 15px;
    top: 8px;
  }
  .project-title {
    font-size: 1.25rem;
  }
  .project-badge-3d {
    top: -10px;
    left: 10px;
    font-size: 0.7rem;
    padding: 0.3rem 0.75rem;
  }
  .logo-inner-stage {
    padding: 1.5rem;
    min-height: 160px;
  }
  .project-logo-img {
    max-width: 160px;
    max-height: 120px;
  }
}
</style>
