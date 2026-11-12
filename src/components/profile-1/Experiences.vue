<template>
  <section id="experience" class="experience">
    <div class="section-header-3d" data-aos="fade-down" data-aos-duration="1000">
      <span class="section-eyebrow">Career Milestones</span>
      <h2>Professional Experience</h2>
      <div class="header-divider-3d"></div>
      <p class="section-subtitle">
        Architectural leadership and full-stack engineering across scalable enterprise ecosystems.
      </p>
    </div>

    <!-- 3D Timeline Container -->
    <div class="timeline-3d-wrapper">
      <div class="timeline-spine-glow"></div>

      <div class="timeline-cards-list">
        <div
          v-for="(project, index) in experiences"
          :key="project.company"
          class="experience-card-3d"
          :ref="(el) => setExpRef(el as HTMLElement, index)"
          data-aos="fade-up"
          :data-aos-delay="index * 120"
        >
          <!-- 3D Milestone Node on Timeline Spine -->
          <div class="timeline-node-3d">
            <span class="node-pulse"></span>
            <span class="node-core"></span>
          </div>

          <div class="exp-card-inner">
            <!-- Header: Company Logo & Titles -->
            <div class="exp-header-3d">
              <div class="company-logo-pod-3d">
                <img :src="project.logo" :alt="project.company" class="company-logo-img" />
              </div>

              <div class="exp-titles">
                <div class="exp-top-row">
                  <h3 class="exp-role">{{ project.title }}</h3>
                  <span class="exp-duration-badge">
                    <i class="far fa-calendar-alt"></i>
                    {{ project.duration }}
                  </span>
                </div>
                <h4 class="company-name">
                  <i class="fas fa-building"></i>
                  <span>{{ project.company }}</span>
                </h4>
              </div>
            </div>

            <!-- Tasks Breakdown -->
            <div class="exp-tasks-3d">
              <ul>
                <li v-for="(task, tIndex) in project.tasks" :key="tIndex">
                  <span class="bullet-arrow">▹</span>
                  <span class="task-text" v-html="highlightKeyTerms(task)"></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3D Project Involvement Grid -->
    <div class="project-involve-section" data-aos="fade-up" data-aos-duration="1200">
      <div class="involve-header text-center">
        <h3>Ecosystems & Projects Involved</h3>
        <p>Notable platforms and organizations I have contributed to</p>
      </div>

      <div class="involve-grid-3d">
        <div
          v-for="(exp_logo, idx) in ExpLogo"
          :key="exp_logo.title"
          class="involve-tile-3d"
          :ref="(el) => setLogoRef(el as HTMLElement, idx)"
          data-aos="zoom-in"
          :data-aos-delay="idx * 80"
        >
          <div class="tile-logo-frame">
            <img :src="exp_logo.logo" :alt="exp_logo.title" class="involve-logo-img" />
          </div>
          <span class="tile-label">{{ exp_logo.title }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { init3dTilt } from '@/utils/tilt3d'

const expElements = ref<HTMLElement[]>([])
const logoElements = ref<HTMLElement[]>([])
let cleanups: (() => void)[] = []

const setExpRef = (el: HTMLElement | null, idx: number) => {
  if (el) expElements.value[idx] = el
}

const setLogoRef = (el: HTMLElement | null, idx: number) => {
  if (el) logoElements.value[idx] = el
}

onMounted(() => {
  nextTick(() => {
    expElements.value.forEach((el) => {
      if (el) {
        cleanups.push(
          init3dTilt(el, {
            maxTilt: 6,
            perspective: 1100,
            scale: 1.015,
            speed: 0.1,
          })
        )
      }
    })

    logoElements.value.forEach((el) => {
      if (el) {
        cleanups.push(
          init3dTilt(el, {
            maxTilt: 15,
            perspective: 800,
            scale: 1.06,
            speed: 0.15,
          })
        )
      }
    })
  })
})

onUnmounted(() => {
  cleanups.forEach((c) => c())
})

// Highlight critical architectural terms in the task descriptions
const highlightKeyTerms = (text: string) => {
  const keywords = [
    'microservices',
    'Apache Kafka',
    'Debezium CDC',
    'Redis GeoSets',
    'PostgreSQL/PostGIS',
    'SignalR WebSockets',
    'Apache Airflow',
    'ERPNext REST APIs',
    '.NET 8',
    'Clean Architecture',
    'CQRS',
    'Vue 3',
    'TypeScript',
    'NestJS',
    'Golang',
    'Agora',
    'Socket.IO',
    'Docker',
    'CI/CD',
    'Laravel',
  ]
  let result = text
  keywords.forEach((kw) => {
    const reg = new RegExp(`(${kw})`, 'gi')
    result = result.replace(reg, '<strong class="highlight-kw">$1</strong>')
  })
  return result
}

const codeClansTask =
  'Developed and maintained responsive, high-performance web applications using Laravel, Vue.js, Bootstrap, jQuery, MySQL, JavaScript, HTML5, CSS, and AJAX, with integration of RESTful APIs, authentication systems to enhance functionality and user experience. -\n' +
  'Developed backend services with NestJS, Sequelize ORM, and TypeORM, creating RESTful and GraphQL APIs with PostgreSQL and MySQL, using Redis for performance optimization. -\n' +
  'Used Cron jobs and queues to run scheduled tasks and handle background jobs, making the system faster and more efficient. -\n' +
  'Developed and maintained enterprise web applications with C# and ASP.NET. -\n' +
  'Implemented JWT authentication and role-based access control (RBAC) for security. -\n' +
  'Utilized Docker for streamlined application setup and deployment. -\n' +
  'Managed source code using Git, GitHub, and GitLab, integrating CI/CD. -\n' +
  'Using Swagger documentation to improve API usability for developers. -\n' +
  'Developed SQL stored procedures and functions to optimize data retrieval for reports, and used database triggers to automate updates, ensuring data accuracy. -\n' +
  'Integrated Mailgun for automated emails and Firebase Cloud Messaging for cross-platform push notifications to boost user engagement. -\n' +
  'Implemented activity logging to track user actions and improve system monitoring and security.\n'

const experiences = [
  {
    company: 'Durian Inn Co,Ltd',
    title: 'Senior Software Developer',
    duration: 'March 2026 - Present',
    logo: '/img/project-logo/durainx-logo.png',
    website: '#',
    tasks: [
      'Architected 10+ core microservices (Files, Sms/Email, Identity, Otp, Merchant, Rider, Wallet, Orders, Express, Delivery Dispatch, Call, Notification, Rating) using .NET 8, Clean Architecture, and CQRS, establishing clear domain boundaries and high system availability.',
      'Implemented event-driven synchronization across services using Apache Kafka and Debezium CDC, eliminating data mismatch and dual-write issues.',
      'Engineered real-time driver tracking and geofencing by combining Redis GeoSets, PostgreSQL/PostGIS, and SignalR WebSockets for live dispatch updates.',
      'Built automated batch workflows with Apache Airflow to handle scheduled ETL, data synchronization across microservices, and system maintenance.',
      'Integrated ERPNext REST APIs to automate transaction settlement and ledger reconciliation, removing manual intervention and accounting mismatches.',
      'Modular Admin Portals: Involved in building modular admin portals (Sales, Merchant, AR, Operations) using Vue 3, TypeScript, PrimeVue, and Tailwind CSS for streamlined management and auditing.',
      'Telegram Ecosystem Integration: Involved in building automated Telegram Bot alerts for real-time logs and developing Telegram Mini Apps for mobile user and merchant accessibility.',
    ],
  },
  {
    company: 'Aibodia',
    title: 'Web Developer',
    duration: 'July 2025 - Feb 2026',
    logo: 'https://media.licdn.com/dms/image/v2/D560BAQFPv00NMERH-g/company-logo_200_200/company-logo_200_200/0/1726214406081/meta_11_logo?e=2147483647&v=beta&t=dVXeHuMS6y7lNla2WFECdzbJZ4qEmGbwUkjDDXdCRKM',
    website: 'https://aibodia.com',
    tasks: [
      'Full-Stack Development - Delivered a messaging and live streaming platform as the core product; built a full-stack management system using Nuxt.js for data, user administration, and role management.',
      'Backend & Real-Time backend services with NestJS and Golang; designed and documented RESTful APIs.',
      'Streaming & Communication - Integrated Agora for low-latency live streaming, GetStream for feature-rich real-time chat, and Socket.IO for bidirectional event-driven communication across high-concurrency sessions.',
    ],
  },
  {
    company: 'Codeclans',
    title: 'Web Developer',
    duration: 'Jan 2023 - Jun 2025',
    logo: '/img/project-logo/codeclans.png',
    website: 'https://codeclans.asia/',
    tasks: codeClansTask
      .split('-')
      .map((t) => t.trim())
      .filter((t) => t.length > 0),
  },
  {
    company: 'Eazy Partner Solution Co.,Ltd',
    title: 'Web Developer',
    logo: '/img/project-logo/ez-partner.png',
    website: 'https://www.facebook.com/ONEMILLIONSQUOTES/',
    duration: 'Jan 2021 - Jun 2023',
    tasks: [
      'Developed a property management system for leasing, sales, and operations of properties.',
      'Built responsive web applications using HTML, CSS, JavaScript, jQuery, and Alpine.js.',
      'Designed and implemented complex features with PHP, Laravel, and Livewire.',
      'Optimized application performance and user experience through data analysis.',
      'Collaborated with UX/UI teams for seamless design integration.',
      'Worked with REST APIs, leveraging hands-on experience.',
      'Continuously learned and adapted to the latest web development technologies.',
    ],
  },
]

const ExpLogo = ref([
  { title: 'Durian Inn', logo: '/img/project-logo/durainx-logo.png' },
  { title: 'AIA Cambodia', logo: '/img/project-logo/aia.png' },
  { title: 'Active People', logo: '/img/project-logo/ap.png' },
  { title: 'Morea Portal', logo: '/img/project-logo/morea.png' },
  { title: 'Discover Laos', logo: '/img/project-logo/discoverLaos.png' },
  { title: 'MLMUPC', logo: '/img/project-logo/mlmupc.png' },
  { title: 'EAZY Partner Solution', logo: '/img/project-logo/ez-partner.png' },
])
</script>

<style scoped>
.experience {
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

/* 3D Timeline Wrapper */
.timeline-3d-wrapper {
  position: relative;
  padding-left: 2rem;
  margin-bottom: 6rem;
}

/* Glowing Timeline Spine */
.timeline-spine-glow {
  position: absolute;
  top: 10px;
  bottom: 10px;
  left: 0;
  width: 3px;
  background: linear-gradient(
    180deg,
    var(--accent) 0%,
    var(--accent-2) 50%,
    rgba(0, 240, 255, 0.2) 100%
  );
  box-shadow: 0 0 12px var(--accent);
  border-radius: 3px;
}

.timeline-cards-list {
  display: flex;
  flex-direction: column;
  gap: 2.75rem;
}

/* 3D Experience Card */
.experience-card-3d {
  position: relative;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 2rem;
  transform-style: preserve-3d;
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.15),
    0 1px 0 rgba(255, 255, 255, 0.1) inset;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.experience-card-3d:hover {
  border-color: var(--accent);
  box-shadow:
    0 22px 50px rgba(0, 0, 0, 0.25),
    0 0 35px rgba(0, 240, 255, 0.15);
}

/* Milestone Node on Spine */
.timeline-node-3d {
  position: absolute;
  top: 32px;
  left: -2.75rem;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.node-core {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}

.node-pulse {
  position: absolute;
  inset: -4px;
  border: 1.5px solid var(--accent);
  border-radius: 50%;
  animation: nodePing 2.5s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes nodePing {
  0% {
    transform: scale(0.6);
    opacity: 1;
  }
  100% {
    transform: scale(2.2);
    opacity: 0;
  }
}

/* Card Header */
.exp-header-3d {
  display: flex;
  align-items: center;
  gap: 1.75rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border);
  transform: translateZ(20px);
}

.company-logo-pod-3d {
  width: 75px;
  height: 75px;
  border-radius: 20px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.12),
    0 1px 0 rgba(255, 255, 255, 0.15) inset;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.experience-card-3d:hover .company-logo-pod-3d {
  transform: scale(1.08) translateZ(10px);
  border-color: var(--accent);
}

.company-logo-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.exp-titles {
  flex: 1;
}

.exp-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.35rem;
}

.exp-role {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.exp-duration-badge {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent);
  background: rgba(0, 240, 255, 0.08);
  border: 1px solid rgba(0, 240, 255, 0.2);
  padding: 0.35rem 0.85rem;
  border-radius: 50px;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.company-name {
  font-size: 1rem;
  color: var(--text-secondary);
  font-weight: 600;
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.company-name i {
  color: var(--accent);
  font-size: 0.9rem;
}

/* Tasks */
.exp-tasks-3d ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  transform: translateZ(15px);
}

.exp-tasks-3d li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.96rem;
  line-height: 1.7;
  color: var(--text-secondary);
}

.bullet-arrow {
  color: var(--accent);
  font-size: 1.1rem;
  line-height: 1.4;
  flex-shrink: 0;
}

:deep(.highlight-kw) {
  color: var(--text-primary);
  font-weight: 600;
  background: rgba(0, 240, 255, 0.06);
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
}

/* Project Involve Section */
.project-involve-section {
  background: var(--glass-bg);
  border: 1px solid var(--border);
  border-radius: 28px;
  padding: 3rem 2rem;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.12);
}

.involve-header h3 {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.4rem;
}

.involve-header p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 2.5rem;
}

.involve-grid-3d {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 1.5rem;
}

.involve-tile-3d {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 1.25rem 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  transform-style: preserve-3d;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition:
    border-color 0.3s ease,
    background 0.3s ease;
}

.involve-tile-3d:hover {
  border-color: var(--accent);
  background: var(--glass-bg);
}

.tile-logo-frame {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateZ(15px);
}

.involve-logo-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 10px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
  transition: transform 0.3s ease;
}

.involve-tile-3d:hover .involve-logo-img {
  transform: scale(1.1);
}

.tile-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-align: center;
  transform: translateZ(10px);
  transition: color 0.3s ease;
}

.involve-tile-3d:hover .tile-label {
  color: var(--text-primary);
}

/* Responsive */
@media (max-width: 768px) {
  .experience {
    padding: 4rem 1rem;
  }
  .timeline-3d-wrapper {
    padding-left: 1.5rem;
  }
  .timeline-node-3d {
    left: -2.15rem;
  }
  .experience-card-3d {
    padding: 1.35rem;
  }
  .exp-header-3d {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  .company-logo-pod-3d {
    width: 60px;
    height: 60px;
  }
  .involve-grid-3d {
    grid-template-columns: repeat(auto-fit, minmax(105px, 1fr));
    gap: 1rem;
  }
  .tile-logo-frame {
    width: 48px;
    height: 48px;
  }
}
</style>
