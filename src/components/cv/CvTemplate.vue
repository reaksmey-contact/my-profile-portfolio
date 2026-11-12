<template>
  <div class="cv-page" :class="{ 'dark-mode': isDark }">
    <!-- Top Action Bar (hidden on print) -->
    <header class="cv-action-bar no-print">
      <div class="action-left">
        <router-link to="/me" class="btn-action btn-back">
          <i class="fas fa-arrow-left"></i>
          <span>Back to Portfolio</span>
        </router-link>
      </div>

      <div class="action-title">
        <span class="badge-role">CV Preview</span>
        <h2>Reaksmey Ravy - Senior Software Developer</h2>
      </div>

      <div class="action-right">
        <button @click="toggleTheme" class="btn-action btn-theme" :title="isDark ? 'Switch to Paper Mode' : 'Switch to Dark Mode'">
          <i :class="isDark ? 'fas fa-sun' : 'fas fa-moon'"></i>
          <span>{{ isDark ? 'Paper Mode' : 'Dark Mode' }}</span>
        </button>
        <button @click="printCV" class="btn-action btn-print">
          <i class="fas fa-print"></i>
          <span>Print / PDF</span>
        </button>
        <a href="/pdf/reaksmey-cv.pdf" download="reaksmey-cv.pdf" class="btn-action btn-download">
          <i class="fas fa-file-download"></i>
          <span>Download CV</span>
        </a>
      </div>
    </header>

    <!-- Main Printable CV Sheet -->
    <main class="cv-sheet-wrapper">
      <div class="cv-sheet" id="printable-cv">
        <!-- LEFT COLUMN (Profile, Contact, About, Skills, Education, References) -->
        <aside class="cv-sidebar">
          <!-- Profile Header -->
          <div class="sidebar-header">
            <div class="avatar-ring">
              <img src="/img/my-img/me.JPG" alt="Reaksmey Ravy" class="avatar-img" />
            </div>
            <div class="header-titles">
              <h1 class="candidate-name">REAKSMEY RAVY</h1>
              <p class="candidate-title">Senior Software Developer</p>
            </div>
          </div>

          <!-- Contact Section -->
          <section class="sidebar-section">
            <h2 class="section-title">
              <i class="fas fa-phone-alt title-icon"></i>
              <span>Contact</span>
            </h2>
            <ul class="contact-list">
              <li>
                <i class="fas fa-phone-alt"></i>
                <a href="tel:+85581514641">+855 81 514 641</a>
              </li>
              <li>
                <i class="fas fa-envelope"></i>
                <a href="mailto:reaksmey.contact@gmail.com">reaksmey.contact@gmail.com</a>
              </li>
              <li>
                <i class="fas fa-map-marker-alt"></i>
                <span>Sen Sok District, Phnom Penh</span>
              </li>
              <li>
                <i class="fas fa-globe"></i>
                <a href="https://reaksmey.vercel.app" target="_blank" rel="noopener">https://reaksmey.vercel.app</a>
              </li>
              <li>
                <i class="fab fa-linkedin"></i>
                <a href="https://linkedin.com/in/reaksmey-ravy-173780288" target="_blank" rel="noopener">linkedin.com/in/reaksmey-ravy-173780288</a>
              </li>
            </ul>
          </section>

          <!-- About Me Section -->
          <section class="sidebar-section">
            <h2 class="section-title">
              <i class="fas fa-user title-icon"></i>
              <span>About Me</span>
            </h2>
            <p class="about-text">
              Experienced Full-Stack Web Developer skilled at building reliable, high-performance websites. Strong problem solver and team player, adaptable and focused on meeting deadlines. Passionate about creating efficient, scalable solutions using the latest technologies.
            </p>
          </section>

          <!-- Skills Section -->
          <section class="sidebar-section">
            <h2 class="section-title">
              <i class="fas fa-puzzle-piece title-icon"></i>
              <span>Skills</span>
            </h2>

            <div class="skill-category" v-for="category in skillCategories" :key="category.name">
              <h3 class="category-name">{{ category.name }}</h3>
              <p class="category-items">{{ category.items }}</p>
            </div>
          </section>

          <!-- Education Section -->
          <section class="sidebar-section">
            <h2 class="section-title">
              <i class="fas fa-graduation-cap title-icon"></i>
              <span>Education</span>
            </h2>

            <div class="education-timeline">
              <div class="edu-item" v-for="edu in educationList" :key="edu.degree">
                <div class="edu-dot"></div>
                <div class="edu-content">
                  <div class="edu-head">
                    <h3 class="edu-degree">{{ edu.degree }}</h3>
                    <span class="edu-year">{{ edu.years }}</span>
                  </div>
                  <p class="edu-school">{{ edu.school }}</p>
                </div>
              </div>
            </div>
          </section>

          <!-- References Section -->
          <section class="sidebar-section references-section">
            <h2 class="section-title">
              <i class="fas fa-book-open title-icon"></i>
              <span>References</span>
            </h2>

            <div class="references-grid">
              <div class="ref-card" v-for="ref in references" :key="ref.name">
                <h3 class="ref-name">{{ ref.name }}</h3>
                <p class="ref-role">{{ ref.role }}</p>
                <div class="ref-contact">
                  <a :href="'tel:' + ref.phone" class="ref-link">
                    <i class="fas fa-phone-alt"></i>
                    <span>{{ ref.phone }}</span>
                  </a>
                  <a :href="'mailto:' + ref.email" class="ref-link">
                    <i class="fas fa-envelope"></i>
                    <span>{{ ref.email }}</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </aside>

        <!-- RIGHT COLUMN (Work Experiences) -->
        <section class="cv-main">
          <div class="main-header">
            <h2 class="section-title main-section-title">
              <i class="fas fa-briefcase title-icon"></i>
              <span>Experiences</span>
            </h2>
          </div>

          <!-- Experiences Timeline -->
          <div class="experience-timeline">
            <article class="timeline-entry" v-for="(exp, index) in experiences" :key="index">
              <div class="timeline-marker">
                <div class="timeline-dot"></div>
                <div class="timeline-line" v-if="index < experiences.length - 1"></div>
              </div>

              <div class="entry-content">
                <div class="entry-header">
                  <div>
                    <h3 class="company-name">{{ exp.company }}</h3>
                    <h4 class="job-role">{{ exp.role }}</h4>
                  </div>
                  <span class="job-period">{{ exp.period }}</span>
                </div>

                <ul class="task-list">
                  <li v-for="(task, tIndex) in exp.tasks" :key="tIndex" v-html="task"></li>
                </ul>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isDark = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
}

const printCV = () => {
  window.print()
}

const skillCategories = [
  {
    name: 'Programming Languages',
    items: 'C#, Go, TypeScript, JavaScript, PHP, SQL',
  },
  {
    name: 'Frontend Technologies',
    items: 'Vue.js, Nuxt.js, Tailwind CSS, Alpine.js, Bootstrap, HTML5, CSS3',
  },
  {
    name: 'Backend Technologies',
    items: '.NET 8 / .NET Core, Laravel, Livewire, NestJS, Golang, Sequelize, TypeORM, Socket.IO, gRPC, Swagger, Bull/Queue',
  },
  {
    name: 'ORM & Data Access',
    items: 'Entity Framework Core (EF Core), TypeORM, Sequelize',
  },
  {
    name: 'Databases',
    items: 'MySQL, PostgreSQL, SQL Server, Mongo',
  },
  {
    name: 'Caching, Streaming & CDC',
    items: 'Redis, Apache Kafka, Debezium',
  },
  {
    name: 'DevOps & Tools',
    items: 'Docker, Docker Compose, Nginx, Git (GitHub, GitLab), JetBrains (Rider, DataGrip), Postman/Bruno',
  },
]

const educationList = [
  {
    degree: 'Bachelor of Computer Science',
    school: 'BuildBright University (BBU)',
    years: '2016 - 2020',
  },
  {
    degree: 'Bachelor of English Foreign Language',
    school: 'University of Battambang (UBB)',
    years: '2016 - 2020',
  },
  {
    degree: 'High school with a diploma',
    school: 'Thmorkoul High School, Battambang.',
    years: '2013 - 2016',
  },
]

const references = [
  {
    name: 'Tip Ket',
    role: 'DurianX / Software development manager',
    phone: '+855 85 966 669',
    email: 'ket.tip@durianx.com',
  },
  {
    name: 'Thavrith Tok',
    role: 'Aibodia / Software development manager',
    phone: '+855 93710002',
    email: 'thavrithtk@gmail.com',
  },
]

const experiences = [
  {
    company: 'Durian Inn Co,Ltd',
    role: 'Senior Software Developer',
    period: 'March 2026 - Present',
    tasks: [
      'Architected a multi-vertical food and express delivery platform : 10+ Architected core microservices (Files, Sms/Email, Identity, Otp, Merchant, Rider, Wallet, Orders, Express, Delivery Dispatch, Call, Notification, Rating) using .NET 8, Clean Architecture, and CQRS, establishing clear domain boundaries and high system availability.',
      'Implemented event-driven synchronization across services using <b>Apache Kafka</b> and <b>Debezium CDC</b>, eliminating data mismatch and dual-write issues.',
      'Engineered real-time driver tracking and geofencing by combining <b>Redis GeoSets</b>, <b>PostgreSQL/PostGIS</b>, and <b>SignalR WebSockets</b> for live dispatch updates.',
      'Built automated batch workflows with <b>Apache Airflow</b> to handle scheduled ETL, data synchronization across microservices, and system maintenance.',
      'Integrated <b>ERPNext REST APIs</b> to automate transaction settlement and ledger reconciliation, removing manual intervention and accounting mismatches.',
      '<b>Modular Admin Portals:</b> Involved in building modular admin portals (Sales, Merchant, AR, Operations) using Vue 3, TypeScript, PrimeVue, and Tailwind CSS for streamlined management and auditing.',
      '<b>Telegram Ecosystem Integration:</b> Involved in building automated Telegram Bot alerts for real-time logs and developing Telegram Mini Apps for mobile user and merchant accessibility.',
    ],
  },
  {
    company: 'Aibodia',
    role: 'Full-Stack Web Developer',
    period: 'July 2025 - Feb 2026',
    tasks: [
      '<b>Full-Stack Development:</b> Delivered a messaging and live streaming platform as the core product; built a full-stack management system using Nuxt.js for data and content administration.',
      '<b>Backend & Real-Time Services:</b> Designed, developed, and documented high-performance RESTful APIs using NestJS and Golang to support scalable real-time applications.',
      '<b>Streaming & Communication:</b> Implemented low-latency live streaming with Agora, real-time chat using GetStream, and bidirectional communication via Socket.IO.',
    ],
  },
  {
    company: 'CodeClans',
    role: 'Full-Stack Web Developer',
    period: 'Jan 2023 – Jun 2025',
    tasks: [
      '<b>Full-Stack Development:</b> Developed web apps using Laravel, Vue.js, and modern frontend stack; built and consumed RESTful APIs with AJAX and secure authentication.',
      '<b>Backend Services:</b> Developed backend services with ASP.NET and NestJS across PostgreSQL, MySQL, and SQL Server; optimized performance via Redis, Cron jobs, and message queues.',
      '<b>Security & DevOps:</b> Applied JWT and RBAC for access control; containerized with Docker and managed CI/CD via GitHub/GitLab.',
      '<b>Data & Integrations:</b> Built stored procedures, functions, and triggers for data integrity; integrated Mailgun, Firebase FCM, activity logging, and Swagger API documentation.',
    ],
  },
  {
    company: 'Eazy Partner Solution Co.,Ltd',
    role: 'Web Developer',
    period: 'Jan 2021 - Dec 2023',
    tasks: [
      '<b>Full-Stack Development:</b> Built a property and parking management system covering leasing, sales, and operations; developed responsive UIs with HTML, CSS, JavaScript, jQuery, and Alpine.js.',
      '<b>Backend:</b> Designed and implemented complex features using PHP, Laravel, and Livewire; integrated RESTful APIs and optimized application performance through data-driven analysis.',
      '<b>Collaboration & Growth:</b> Partnered with UX/UI teams for seamless design integration; consistently adopted emerging web technologies to stay current with industry standards.',
    ],
  },
]
</script>

<style scoped>
/* Base Fonts & Variables */
.cv-page {
  --cv-bg: #f1f5f9;
  --sheet-bg: #ffffff;
  --text-main: #1e293b;
  --text-muted: #475569;
  --text-light: #64748b;
  --primary: #0284c7;
  --primary-dark: #0369a1;
  --primary-light: #e0f2fe;
  --accent: #2563eb;
  --border: #e2e8f0;
  --border-strong: #cbd5e1;
  --timeline-line: #cbd5e1;
  --shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.1), 0 20px 25px -5px rgba(0, 0, 0, 0.05);

  min-height: 100vh;
  background-color: var(--cv-bg);
  color: var(--text-main);
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  padding-bottom: 4rem;
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* Dark Theme (Toggleable) */
.cv-page.dark-mode {
  --cv-bg: #090d16;
  --sheet-bg: #0f172a;
  --text-main: #f1f5f9;
  --text-muted: #cbd5e1;
  --text-light: #94a3b8;
  --primary: #38bdf8;
  --primary-dark: #0284c7;
  --primary-light: rgba(56, 189, 248, 0.15);
  --accent: #60a5fa;
  --border: #1e293b;
  --border-strong: #334155;
  --timeline-line: #334155;
  --shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
}

/* Top Sticky Action Bar */
.cv-action-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.85rem 2rem;
  background: rgba(15, 23, 42, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.action-title {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.action-title h2 {
  font-size: 1.05rem;
  font-weight: 600;
  margin: 0;
  color: #f8fafc;
}

.badge-role {
  background: linear-gradient(135deg, #0284c7, #2563eb);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
}

.action-right, .action-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.btn-action {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.btn-back {
  background: rgba(255, 255, 255, 0.1);
  color: #e2e8f0;
}
.btn-back:hover {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.btn-theme {
  background: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
  border-color: rgba(255, 255, 255, 0.15);
}
.btn-theme:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

.btn-print {
  background: #0284c7;
  color: #ffffff;
}
.btn-print:hover {
  background: #0369a1;
  transform: translateY(-1px);
}

.btn-download {
  background: #10b981;
  color: #ffffff;
}
.btn-download:hover {
  background: #059669;
  transform: translateY(-1px);
}

/* CV Sheet Presentation */
.cv-sheet-wrapper {
  max-width: 1120px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.cv-sheet {
  background-color: var(--sheet-bg);
  border-radius: 12px;
  box-shadow: var(--shadow);
  border: 1px solid var(--border);
  display: flex;
  overflow: hidden;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

/* SIDEBAR (Left 38%) */
.cv-sidebar {
  width: 38%;
  background-color: var(--sheet-bg);
  border-right: 1.5px solid var(--border);
  padding: 2.2rem 1.8rem;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1.5px solid var(--border);
}

.avatar-ring {
  width: 82px;
  height: 82px;
  border-radius: 50%;
  padding: 3px;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(2, 132, 199, 0.25);
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  background: #ffffff;
}

.header-titles .candidate-name {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--primary);
  line-height: 1.15;
  margin: 0 0 0.35rem 0;
  letter-spacing: 0.5px;
}

.header-titles .candidate-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--accent);
  margin: 0;
  letter-spacing: 0.2px;
}

/* Sidebar Section Common */
.sidebar-section {
  margin-bottom: 1.75rem;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-main);
  margin: 0 0 0.85rem 0;
  padding-bottom: 0.4rem;
  border-bottom: 1.5px solid var(--border);
}

.section-title .title-icon {
  font-size: 1rem;
  color: var(--primary);
}

/* Contact List */
.contact-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.contact-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.84rem;
  color: var(--text-muted);
  margin-bottom: 0.65rem;
  line-height: 1.4;
  word-break: break-word;
}

.contact-list li i {
  color: var(--primary);
  font-size: 0.9rem;
  width: 16px;
  margin-top: 0.15rem;
  flex-shrink: 0;
  text-align: center;
}

.contact-list a {
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease;
}

.contact-list a:hover {
  color: var(--primary);
  text-decoration: underline;
}

/* About Text */
.about-text {
  font-size: 0.83rem;
  line-height: 1.6;
  color: var(--text-muted);
  margin: 0;
  text-align: justify;
}

/* Skills Category */
.skill-category {
  margin-bottom: 0.75rem;
}

.category-name {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-main);
  margin: 0 0 0.15rem 0;
}

.category-items {
  font-size: 0.8rem;
  line-height: 1.45;
  color: var(--text-muted);
  margin: 0;
}

/* Education Timeline */
.education-timeline {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.edu-item {
  position: relative;
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
}

.edu-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--primary);
  margin-top: 0.25rem;
  flex-shrink: 0;
  box-shadow: 0 0 0 3px var(--primary-light);
}

.edu-content {
  flex: 1;
}

.edu-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
}

.edu-degree {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--primary);
  margin: 0;
}

.edu-year {
  font-size: 0.72rem;
  color: var(--text-light);
  white-space: nowrap;
}

.edu-school {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin: 0.15rem 0 0 0;
}

/* References Section */
.references-grid {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.ref-card {
  padding: 0.65rem 0.85rem;
  background: var(--primary-light);
  border-radius: 8px;
  border-left: 3px solid var(--primary);
}

.ref-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--text-main);
  margin: 0 0 0.15rem 0;
}

.ref-role {
  font-size: 0.76rem;
  color: var(--text-muted);
  margin: 0 0 0.45rem 0;
}

.ref-contact {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.ref-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.78rem;
  color: var(--primary-dark);
  text-decoration: none;
}

.ref-link:hover {
  text-decoration: underline;
}

.ref-link i {
  font-size: 0.75rem;
  width: 14px;
}

/* MAIN COLUMN (Right 62%) */
.cv-main {
  width: 62%;
  padding: 2.2rem 2.2rem 2.2rem 1.8rem;
}

.main-header {
  margin-bottom: 1.5rem;
}

.main-section-title {
  font-size: 1.35rem;
  padding-bottom: 0.5rem;
}

/* Timeline Layout for Experiences */
.experience-timeline {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.timeline-entry {
  display: flex;
  gap: 1.15rem;
  position: relative;
}

.timeline-marker {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.timeline-dot {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--primary);
  border: 2.5px solid var(--sheet-bg);
  box-shadow: 0 0 0 3px var(--primary-light);
  z-index: 2;
  margin-top: 0.2rem;
}

.timeline-line {
  position: absolute;
  top: 15px;
  bottom: -25px;
  width: 2px;
  background-color: var(--timeline-line);
  z-index: 1;
}

.entry-content {
  flex: 1;
}

.entry-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.65rem;
}

.company-name {
  font-size: 1.05rem;
  font-weight: 750;
  color: var(--text-main);
  margin: 0;
  line-height: 1.25;
}

.job-role {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--primary);
  margin: 0.2rem 0 0 0;
}

.job-period {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-light);
  background: var(--primary-light);
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  white-space: nowrap;
}

/* Task Bullets */
.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.task-list li {
  position: relative;
  padding-left: 1.15rem;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--text-muted);
  margin-bottom: 0.5rem;
}

.task-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  top: -0.1rem;
  color: var(--primary);
  font-size: 1rem;
  font-weight: bold;
}

.task-list li:last-child {
  margin-bottom: 0;
}

.task-list :deep(b) {
  color: var(--text-main);
  font-weight: 600;
}

/* ========================================================
   PRINT STYLES (@media print)
   ======================================================== */
@media print {
  @page {
    size: A4 portrait;
    margin: 8mm 6mm;
  }

  /* Hide Web UI Elements */
  .no-print,
  .custom-scrolltop,
  .cv-action-bar,
  .moon-sky-container {
    display: none !important;
  }

  body,
  .cv-page {
    background-color: #ffffff !important;
    color: #1e293b !important;
    padding: 0 !important;
    margin: 0 !important;
    min-height: auto !important;
  }

  .cv-sheet-wrapper {
    max-width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .cv-sheet {
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    width: 100% !important;
  }

  .cv-sidebar {
    width: 36% !important;
    padding: 0 12px 0 0 !important;
    border-right: 1.5px solid #cbd5e1 !important;
  }

  .cv-main {
    width: 64% !important;
    padding: 0 0 0 16px !important;
  }

  /* Exact Color Preservation */
  *,
  *::before,
  *::after {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    color-adjust: exact !important;
  }

  .header-titles .candidate-name {
    color: #0369a1 !important;
  }

  .header-titles .candidate-title,
  .job-role,
  .section-title .title-icon,
  .edu-degree {
    color: #0284c7 !important;
  }

  .timeline-entry,
  .sidebar-section {
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .task-list li {
    font-size: 0.77rem !important;
    line-height: 1.45 !important;
    margin-bottom: 0.35rem !important;
  }
}

/* ========================================================
   RESPONSIVE DESIGN (Tablets & Mobile)
   ======================================================== */
@media (max-width: 860px) {
  .cv-action-bar {
    flex-direction: column;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    text-align: center;
  }

  .action-title {
    flex-direction: column;
    gap: 0.25rem;
  }

  .cv-sheet {
    flex-direction: column;
  }

  .cv-sidebar,
  .cv-main {
    width: 100%;
    padding: 1.5rem;
    border-right: none;
  }

  .cv-sidebar {
    border-bottom: 1.5px solid var(--border);
  }

  .entry-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.35rem;
  }
}

@media print {
  @page {
    size: A4 portrait;
    margin: 10mm 12mm;
  }

  .no-print,
  .custom-scrolltop,
  .moon-sky-container {
    display: none !important;
  }

  body,
  .cv-screen-container {
    background: transparent !important;
    background-color: #ffffff !important;
    padding: 0 !important;
    margin: 0 !important;
    min-height: auto !important;
  }

  .cv-a4-sheet {
    width: 100% !important;
    min-height: auto !important;
    padding: 0 !important;
    margin: 0 !important;
    box-shadow: none !important;
    border: none !important;
  }

  *,
  *::before,
  *::after {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    color-adjust: exact !important;
  }

  .cv-job,
  .cv-section {
    page-break-inside: avoid;
    break-inside: avoid;
  }
}

/* Responsive adjustments for narrow screens */
@media (max-width: 820px) {
  .cv-a4-sheet {
    width: 100%;
    padding: 1.25rem 1rem;
    min-height: auto;
  }

  .toolbar-content {
    flex-direction: column;
    gap: 0.65rem;
    text-align: center;
  }

  .cv-header {
    flex-direction: column;
    text-align: center;
  }

  .cv-contact-details {
    grid-template-columns: 1fr;
  }

  .skill-category {
    width: 120px;
    white-space: normal;
  }

  .cv-job-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .edu-line {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.15rem;
  }

  .cv-ref-grid {
    grid-template-columns: 1fr;
  }
}
</style>
