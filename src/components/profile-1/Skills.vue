<template>
  <section id="skills" class="skills">
    <div class="section-header-3d" data-aos="fade-down" data-aos-duration="1000">
      <span class="section-eyebrow">Technical Mastery</span>
      <h2>Skills & Technologies</h2>
      <div class="header-divider-3d"></div>
      <p class="section-subtitle">
        Specialized toolchain and technologies engineered for high-availability systems and modern web applications.
      </p>
    </div>

    <!-- 3D Category Filter Pills -->
    <div class="filter-bar-3d" data-aos="fade-up" data-aos-duration="1000">
      <button
        v-for="cat in filterCategories"
        :key="cat"
        :class="['filter-pill-3d', { active: activeFilter === cat }]"
        @click="activeFilter = cat"
      >
        <span>{{ cat }}</span>
      </button>
    </div>

    <!-- 3D Skills Pods Grid -->
    <div class="skills-container">
      <div class="skills-pods-grid">
        <div
          v-for="(skill_group, gIndex) in filteredSkillGroups"
          :key="skill_group.category"
          class="skill-pod-card-3d"
          :ref="(el) => setPodRef(el as HTMLElement, gIndex)"
          data-aos="fade-up"
          :data-aos-delay="gIndex * 80"
        >
          <!-- Pod Header with 3D Icon & Tag -->
          <div class="pod-header-3d">
            <div class="pod-icon-glow">
              <i :class="getCategoryIcon(skill_group.category)"></i>
            </div>
            <div>
              <h3 class="pod-title">{{ skill_group.category }}</h3>
              <span class="pod-count">{{ skill_group.items.length }} technologies</span>
            </div>
          </div>

          <!-- 3D Interactive Icons Grid -->
          <div class="skills-grid-3d">
            <div
              v-for="skill in skill_group.items"
              :key="skill.name"
              class="skill-orb-3d"
              :title="skill.name"
            >
              <div class="orb-icon-stage">
                <img
                  :alt="skill.name"
                  :class="[skill?.class, 'orb-img']"
                  :src="skill.icon"
                  loading="lazy"
                />
              </div>
              <span class="orb-name">{{ skill.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { init3dTilt } from '@/utils/tilt3d'

const activeFilter = ref('All')

const filterCategories = [
  'All',
  'Languages',
  'Backend & Architecture',
  'Frontend',
  'Databases & Streaming',
  'DevOps & Tools',
]

const podElements = ref<HTMLElement[]>([])
let cleanups: (() => void)[] = []

const setPodRef = (el: HTMLElement | null, idx: number) => {
  if (el) {
    podElements.value[idx] = el
  }
}

const applyTilts = () => {
  cleanups.forEach((c) => c())
  cleanups = []

  podElements.value.forEach((el) => {
    if (el) {
      cleanups.push(
        init3dTilt(el, {
          maxTilt: 8,
          perspective: 1000,
          scale: 1.02,
          speed: 0.12,
        })
      )
    }
  })
}

onMounted(() => {
  nextTick(applyTilts)
})

onUnmounted(() => {
  cleanups.forEach((c) => c())
})

watch(activeFilter, () => {
  podElements.value = []
  nextTick(applyTilts)
})

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Programming Languages':
      return 'fas fa-terminal'
    case 'Frontend Technologies':
      return 'fas fa-desktop'
    case 'Backend Technologies':
      return 'fas fa-server'
    case 'ORM & Data Access':
      return 'fas fa-database'
    case 'Databases':
      return 'fas fa-hdd'
    case 'Caching, Streaming & CDC':
      return 'fas fa-network-wired'
    case 'DevOps & Tools':
      return 'fas fa-cubes'
    default:
      return 'fas fa-code'
  }
}

const groupedSkills = [
  {
    category: 'Programming Languages',
    filterKey: 'Languages',
    items: [
      {
        name: 'C#',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
      },
      {
        name: 'Go',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
      },
      {
        name: 'TypeScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      },
      {
        name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      },
      {
        name: 'PHP',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
      },
      {
        name: 'SQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg',
      },
    ],
  },
  {
    category: 'Backend Technologies',
    filterKey: 'Backend & Architecture',
    items: [
      {
        name: 'ASP.NET',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg',
      },
      {
        name: 'Laravel',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg',
      },
      {
        name: 'Livewire',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/livewire/livewire-original-wordmark.svg',
      },
      {
        name: 'NestJS',
        icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTML4NC6c6pDdfmXbW8ufyroqby7mexWOwbpKzsIvXxptJBLaq7VW4GK4d&s=10',
      },
      {
        name: 'Golang',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
      },
      {
        name: 'Socket.IO',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg',
      },
      {
        name: 'gRPC',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grpc/grpc-original.svg',
      },
      {
        name: 'Swagger',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg',
      },
      {
        name: 'Bull/Queue',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
      },
    ],
  },
  {
    category: 'Caching, Streaming & CDC',
    filterKey: 'Databases & Streaming',
    items: [
      {
        name: 'Redis',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
      },
      {
        name: 'Apache Kafka',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg',
      },
      {
        name: 'Debezium',
        icon: 'https://avatars.githubusercontent.com/u/11964329?s=280&v=4',
      },
    ],
  },
  {
    category: 'Databases',
    filterKey: 'Databases & Streaming',
    items: [
      {
        name: 'PostgreSQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
      },
      {
        name: 'MySQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      },
      {
        name: 'SQL Server',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg',
      },
      {
        name: 'Mongo',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
      },
    ],
  },
  {
    category: 'ORM & Data Access',
    filterKey: 'Backend & Architecture',
    items: [
      {
        name: 'EF Core',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
      },
      {
        name: 'TypeORM',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typeorm/typeorm-original.svg',
      },
      {
        name: 'Sequelize',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sequelize/sequelize-original.svg',
      },
    ],
  },
  {
    category: 'Frontend Technologies',
    filterKey: 'Frontend',
    items: [
      {
        name: 'Vue.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
      },
      {
        name: 'Nuxt.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg',
      },
      {
        name: 'Tailwind CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
      },
      {
        name: 'Alpine.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/alpinejs/alpinejs-original.svg',
      },
      {
        name: 'Bootstrap',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      },
      {
        name: 'HTML5',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
      },
      {
        name: 'CSS3',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
      },
    ],
  },
  {
    category: 'DevOps & Tools',
    filterKey: 'DevOps & Tools',
    items: [
      {
        name: 'Docker',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      },
      {
        name: 'Docker Compose',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      },
      {
        name: 'Nginx',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg',
      },
      {
        name: 'Git',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      },
      {
        name: 'GitHub',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
        class: 'white-icon',
      },
      {
        name: 'GitLab',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg',
      },
      {
        name: 'JetBrains Rider',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rider/rider-original.svg',
      },
      {
        name: 'DataGrip',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/datagrip/datagrip-original.svg',
      },
      {
        name: 'Postman',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
      },
      {
        name: 'Bruno',
        icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg_Lzbnqk7uA-56-ELFe9rBe7XfOKXi9FwIWM1Dp-m8Q&s=10',
      },
    ],
  },
]

const filteredSkillGroups = computed(() => {
  if (activeFilter.value === 'All') return groupedSkills
  return groupedSkills.filter((group) => group.filterKey === activeFilter.value)
})
</script>

<style scoped>
.skills {
  padding: 6rem 1.5rem;
  max-width: 1240px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.section-header-3d {
  text-align: center;
  margin-bottom: 2.5rem;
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

/* 3D Filter Bar */
.filter-bar-3d {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 3.5rem;
}

.filter-pill-3d {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 0.55rem 1.25rem;
  border-radius: 50px;
  font-size: 0.88rem;
  font-weight: 600;
  font-family: 'Plus Jakarta Sans', sans-serif;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.filter-pill-3d:hover {
  color: var(--text-primary);
  border-color: var(--accent);
  transform: translateY(-2px);
}

.filter-pill-3d.active {
  background: var(--accent-gradient);
  color: #fff;
  border-color: transparent;
  box-shadow:
    0 8px 20px rgba(0, 240, 255, 0.35),
    0 1px 0 rgba(255, 255, 255, 0.25) inset;
  transform: translateY(-2px);
}

/* 3D Pods Grid */
.skills-pods-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
  gap: 2rem;
}

.skill-pod-card-3d {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 1.85rem;
  transform-style: preserve-3d;
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.15),
    0 0 25px rgba(0, 240, 255, 0.05),
    0 1px 0 rgba(255, 255, 255, 0.1) inset;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
  position: relative;
}

.skill-pod-card-3d:hover {
  border-color: var(--accent);
  box-shadow:
    0 20px 45px rgba(0, 0, 0, 0.25),
    0 0 35px rgba(0, 240, 255, 0.2);
}

/* Pod Header */
.pod-header-3d {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.6rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
  transform: translateZ(20px);
}

.pod-icon-glow {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  font-size: 1.25rem;
  box-shadow: 0 4px 15px rgba(0, 240, 255, 0.2);
}

.pod-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.25;
}

.pod-count {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-secondary);
}

/* 3D Skills Grid */
.skills-grid-3d {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(85px, 1fr));
  gap: 1.25rem 0.85rem;
  transform: translateZ(15px);
}

.skill-orb-3d {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  cursor: pointer;
  transform-style: preserve-3d;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.skill-orb-3d:hover {
  transform: translateY(-6px) scale(1.1);
}

.orb-icon-stage {
  width: 58px;
  height: 58px;
  border-radius: 16px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 8px 18px rgba(0, 0, 0, 0.1),
    0 1px 0 rgba(255, 255, 255, 0.15) inset;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.skill-orb-3d:hover .orb-icon-stage {
  background: var(--glass-bg);
  border-color: var(--accent);
  box-shadow:
    0 12px 25px rgba(0, 0, 0, 0.2),
    0 0 20px rgba(0, 240, 255, 0.35);
}

.orb-img {
  width: 32px;
  height: 32px;
  object-fit: contain;
  transition: transform 0.3s ease;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.skill-orb-3d:hover .orb-img {
  transform: scale(1.12);
}

.orb-name {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-align: center;
  line-height: 1.25;
  transition: color 0.3s ease;
}

.skill-orb-3d:hover .orb-name {
  color: var(--text-primary);
}

.white-icon {
  filter: brightness(0) invert(1);
}

/* Responsive */
@media (max-width: 768px) {
  .skills {
    padding: 4rem 1rem;
  }
  .skills-pods-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .skill-pod-card-3d {
    padding: 1.25rem;
  }
  .skills-grid-3d {
    grid-template-columns: repeat(auto-fill, minmax(75px, 1fr));
    gap: 1rem 0.5rem;
  }
  .orb-icon-stage {
    width: 50px;
    height: 50px;
  }
  .orb-img {
    width: 28px;
    height: 28px;
  }
}
</style>
