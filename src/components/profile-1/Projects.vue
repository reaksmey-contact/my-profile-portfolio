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
        :class="['project-card-3d', { reverse: index % 2 === 1 }]"
        :ref="(el) => setProjectRef(el as HTMLElement, index)"
        data-aos="fade-up"
        :data-aos-delay="index * 120"
      >
        <!-- Project 3D Visual Stage -->
        <div class="project-visual-stage">
          <div class="mockup-frame-3d">
            <img :src="project.image" :alt="project.title" class="project-mockup-img" />
            <div class="mockup-glass-rim"></div>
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
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { init3dTilt } from '@/utils/tilt3d'

const projectRefs = ref<HTMLElement[]>([])
let cleanups: (() => void)[] = []

const setProjectRef = (el: HTMLElement | null, idx: number) => {
  if (el) projectRefs.value[idx] = el
}

onMounted(() => {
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
  cleanups.forEach((c) => c())
})

const projects = [
  {
    title: 'DurianX Ecosystem (Consumer, Driver & Merchant Apps)',
    image: '/img/project-logo/durainx/durain-consumer-app.jpg',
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

/* Visual Mockup Stage */
.project-visual-stage {
  flex: 1;
  position: relative;
  transform-style: preserve-3d;
}

.mockup-frame-3d {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.25),
    0 1px 0 rgba(255, 255, 255, 0.1) inset;
  transform: translateZ(25px);
  transition: transform 0.4s ease;
}

.project-card-3d:hover .mockup-frame-3d {
  transform: translateZ(35px) scale(1.02);
}

.project-mockup-img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;
  border-radius: 18px;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-card-3d:hover .project-mockup-img {
  transform: scale(1.05);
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
  z-index: 10;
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

/* Responsive */
@media (max-width: 1024px) {
  .project-card-3d,
  .project-card-3d.reverse {
    flex-direction: column;
    gap: 2rem;
    padding: 1.75rem;
  }
  .project-visual-stage {
    width: 100%;
  }
  .project-mockup-img {
    height: 240px;
  }
}

@media (max-width: 640px) {
  .projects {
    padding: 4rem 1rem;
  }
  .project-card-3d {
    padding: 1.25rem;
  }
  .project-mockup-img {
    height: 190px;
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
}
</style>
