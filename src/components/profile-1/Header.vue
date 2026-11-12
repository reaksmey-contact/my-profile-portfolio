<template>
  <header class="header-3d">
    <div class="logo">
      <a href="#home" class="logo-link">
        <span class="logo-badge">RR</span>
        <span class="logo-text">Ravy Reaksmey</span>
      </a>
    </div>

    <nav class="desktop-nav">
      <ul class="nav-links">
        <li v-for="item in navItems" :key="item.href">
          <a :href="item.href" class="nav-item-3d">
            <span class="nav-item-text">{{ item.label }}</span>
            <span class="nav-glow-indicator"></span>
          </a>
        </li>
      </ul>
    </nav>

    <Teleport to="body">
      <div
        :class="{ active: isNavActive }"
        class="mobile-nav-backdrop"
        @click="isNavActive = false"
      ></div>
      <nav :class="{ active: isNavActive }" class="mobile-nav-3d">
        <div class="mobile-nav-header">
          <span class="logo-text">Navigation</span>
          <button class="mobile-close-btn" @click="isNavActive = false" aria-label="Close menu">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <ul class="mobile-nav-list">
          <li
            v-for="(item, idx) in navItems"
            :key="item.href"
            :style="{ transitionDelay: `${idx * 60}ms` }"
          >
            <a :href="item.href" class="mobile-nav-link" @click="isNavActive = false">
              <i :class="item.icon" class="mobile-nav-icon"></i>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
        <div class="mobile-nav-footer">
          <a href="#contact" class="contact-btn mobile-cta" @click="isNavActive = false">
            Get In Touch
          </a>
        </div>
      </nav>
    </Teleport>

    <div class="header-actions">
      <button
        @click="toggleTheme"
        class="theme-toggle-3d"
        :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
        aria-label="Toggle Dark Mode"
      >
        <div class="theme-icon-flipper" :class="{ flipped: isDark }">
          <i class="fas fa-sun sun-icon"></i>
          <i class="fas fa-moon moon-icon"></i>
        </div>
      </button>

      <a href="#contact" class="contact-btn desktop-cta">Contact me</a>

      <div
        class="hamburger-3d"
        @click="toggleNav"
        :class="{ active: isNavActive }"
        aria-label="Toggle navigation menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const isNavActive = ref(false)
const isDark = ref(true)
const route = useRoute()

const navItems = [
  { label: 'Home', href: '#home', icon: 'fas fa-home' },
  { label: 'About', href: '#about', icon: 'fas fa-user' },
  { label: 'Skills', href: '#skills', icon: 'fas fa-code' },
  { label: 'Experience', href: '#experience', icon: 'fas fa-briefcase' },
  { label: 'Projects', href: '#projects', icon: 'fas fa-layer-group' },
  { label: 'Contact', href: '#contact', icon: 'fas fa-envelope' },
]

const toggleNav = () => {
  isNavActive.value = !isNavActive.value
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('theme', theme)
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
    document.documentElement.setAttribute('data-theme', savedTheme)
  } else {
    isDark.value = true
    document.documentElement.setAttribute('data-theme', 'dark')
  }
})

watch(route, () => {
  isNavActive.value = false
})
</script>

<style scoped>
.header-3d {
  position: sticky;
  top: 1rem;
  margin: 0 auto;
  max-width: 1240px;
  width: calc(100% - 2rem);
  padding: 0.75rem 1.75rem;
  border-radius: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.15),
    0 1px 0 rgba(255, 255, 255, 0.1) inset;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transform-style: preserve-3d;
}

/* Logo */
.logo-link {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
}

.logo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--accent-gradient);
  color: #fff;
  font-weight: 800;
  font-size: 0.95rem;
  font-family: 'Plus Jakarta Sans', sans-serif;
  box-shadow: 0 4px 15px rgba(0, 240, 255, 0.35);
  transform: rotate(-3deg);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.logo-link:hover .logo-badge {
  transform: rotate(0deg) scale(1.08);
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 800;
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.3px;
}

/* Desktop Navigation */
.nav-links {
  display: flex;
  align-items: center;
  gap: 1.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-item-3d {
  position: relative;
  display: inline-block;
  padding: 0.45rem 0.75rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--text-secondary) !important;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.nav-item-3d:hover {
  color: var(--text-primary) !important;
  transform: translateY(-2px);
}

.nav-glow-indicator {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--accent-gradient);
  border-radius: 2px;
  box-shadow: 0 0 10px var(--accent);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateX(-50%);
}

.nav-item-3d:hover .nav-glow-indicator {
  width: 70%;
}

/* Header Actions */
.header-actions {
  display: flex;
  align-items: center;
  gap: 1.1rem;
}

/* 3D Theme Toggle with 3D Coin Flip */
.theme-toggle-3d {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--bg-tertiary);
  cursor: pointer;
  perspective: 600px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.theme-toggle-3d:hover {
  transform: translateY(-2px) scale(1.05);
  border-color: var(--accent);
  box-shadow: 0 6px 15px rgba(0, 240, 255, 0.25);
}

.theme-icon-flipper {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.theme-icon-flipper.flipped {
  transform: rotateY(180deg);
}

.sun-icon,
.moon-icon {
  position: absolute;
  font-size: 1.15rem;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.sun-icon {
  color: #fbbf24;
}

.moon-icon {
  color: #00f0ff;
  transform: rotateY(180deg);
}

/* Hamburger 3D */
.hamburger-3d {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 28px;
  height: 20px;
  cursor: pointer;
  z-index: 1001;
}

.hamburger-3d span {
  display: block;
  height: 2.5px;
  width: 100%;
  background: var(--text-primary);
  border-radius: 4px;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.hamburger-3d.active span:nth-child(1) {
  transform: translateY(8.5px) rotate(45deg);
}

.hamburger-3d.active span:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}

.hamburger-3d.active span:nth-child(3) {
  transform: translateY(-8.5px) rotate(-45deg);
}

/* Mobile Nav Backdrop & 3D Drawer */
.mobile-nav-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 9998;
  opacity: 0;
  visibility: hidden;
  transition: all 0.35s ease;
}

.mobile-nav-backdrop.active {
  opacity: 1;
  visibility: visible;
}

.mobile-nav-3d {
  position: fixed;
  top: 0;
  right: 0;
  width: 82%;
  max-width: 340px;
  height: 100vh;
  background: var(--mobile-nav-bg);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border-left: 1px solid var(--border);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.4);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 9999;
  transform: translateX(105%) rotateY(15deg);
  transform-origin: right center;
  opacity: 0;
  visibility: hidden;
  transition: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.mobile-nav-3d.active {
  transform: translateX(0) rotateY(0deg);
  opacity: 1;
  visibility: visible;
}

.mobile-nav-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.mobile-close-btn {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-primary);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  cursor: pointer;
}

.mobile-nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  flex: 1;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.1rem;
  border-radius: 14px;
  color: var(--text-primary) !important;
  font-size: 1.05rem;
  font-weight: 600;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  text-decoration: none;
  transition: all 0.25s ease;
}

.mobile-nav-link:hover,
.mobile-nav-link:active {
  background: var(--glass-bg);
  border-color: var(--accent);
  transform: translateX(6px);
  color: var(--accent) !important;
}

.mobile-nav-icon {
  font-size: 1.15rem;
  color: var(--accent);
  width: 22px;
}

.mobile-nav-footer {
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}

.mobile-cta {
  display: block;
  text-align: center;
  width: 100%;
}

/* Responsive */
@media (max-width: 992px) {
  .header-3d {
    padding: 0.65rem 1.25rem;
    width: calc(100% - 1.5rem);
    top: 0.75rem;
  }
  .desktop-nav {
    display: none;
  }
  .hamburger-3d {
    display: flex;
  }
}

@media (max-width: 576px) {
  .header-3d {
    padding: 0.55rem 1rem;
    width: calc(100% - 1rem);
    top: 0.5rem;
  }
  .logo-text {
    font-size: 1.1rem;
  }
  .desktop-cta {
    display: none;
  }
}
</style>
