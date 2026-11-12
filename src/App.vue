<template>
  <!-- 3D Scroll Progress Bar -->
  <div class="scroll-progress-3d" :style="{ width: `${scrollPercent}%` }"></div>

  <!-- Ambient 3D Cursor Spotlight (desktop only) -->
  <div
    class="cursor-spotlight-3d"
    :style="{
      transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
      opacity: isCursorActive ? 1 : 0,
    }"
  ></div>

  <!-- 3D Cosmos & Celestial Background -->
  <MoonBackground />

  <div id="app">
    <router-view />
  </div>

  <!-- 3D Scroll to Top Button -->
  <button
    :class="['custom-scrolltop-3d', { visible: showScroll }]"
    @click="scrollToTop"
    aria-label="Scroll to top"
  >
    <div class="scrolltop-inner">
      <i class="fas fa-arrow-up"></i>
    </div>
  </button>
</template>

<script lang="ts" setup>
import { onMounted, ref, reactive, onUnmounted } from 'vue'
import MoonBackground from '@/components/profile-1/MoonBackground.vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

const showScroll = ref(false)
const scrollPercent = ref(0)
const isCursorActive = ref(false)
const cursorPos = reactive({ x: -100, y: -100 })

const handleScroll = () => {
  const currentScroll = window.scrollY
  showScroll.value = currentScroll > 350

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  if (maxScroll > 0) {
    scrollPercent.value = Math.min(100, Math.max(0, (currentScroll / maxScroll) * 100))
  }
}

const handlePointerMove = (e: PointerEvent) => {
  // Only show custom spotlight on fine pointer (mouse/trackpad), not touch
  if (e.pointerType === 'touch') return
  isCursorActive.value = true
  cursorPos.x = e.clientX
  cursorPos.y = e.clientY
}

const handlePointerLeave = () => {
  isCursorActive.value = false
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  AOS.init({
    once: true,
    offset: 60,
    duration: 800,
    easing: 'ease-out-cubic',
  })
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  document.addEventListener('mouseleave', handlePointerLeave)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('pointermove', handlePointerMove)
  document.removeEventListener('mouseleave', handlePointerLeave)
})
</script>

<style lang="scss">
@import '@fortawesome/fontawesome-free/css/all.min.css';
@import 'aos/dist/aos.css';

/* 3D Scroll Progress Bar */
.scroll-progress-3d {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: var(--accent-gradient);
  box-shadow: 0 0 10px var(--accent);
  z-index: 99999;
  pointer-events: none;
  transition: width 0.1s ease-out;
}

/* Ambient 3D Cursor Spotlight */
.cursor-spotlight-3d {
  position: fixed;
  top: -150px;
  left: -150px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(
    circle at center,
    rgba(0, 240, 255, 0.12) 0%,
    rgba(112, 0, 255, 0.06) 45%,
    transparent 70%
  );
  pointer-events: none;
  z-index: 1;
  filter: blur(25px);
  will-change: transform;
  transition: opacity 0.3s ease;
}

[data-theme='light'] .cursor-spotlight-3d {
  background: radial-gradient(
    circle at center,
    rgba(2, 132, 199, 0.08) 0%,
    rgba(124, 58, 237, 0.04) 45%,
    transparent 70%
  );
}

/* 3D Custom Scroll Top Button */
.custom-scrolltop-3d {
  position: fixed;
  bottom: 2.2rem;
  right: 2.2rem;
  background: transparent;
  border: none;
  padding: 0;
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 50%;
  z-index: 1000;
  cursor: pointer;
  perspective: 600px;
  transform-style: preserve-3d;

  /* Hidden state */
  opacity: 0;
  visibility: hidden;
  transform: translateY(20px) scale(0.8);
  transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.custom-scrolltop-3d.visible {
  opacity: 1;
  visibility: visible;
  transform: translateY(0) scale(1);
}

.scrolltop-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--accent-gradient);
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  box-shadow:
    0 10px 25px rgba(0, 240, 255, 0.4),
    0 2px 0 rgba(255, 255, 255, 0.3) inset;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.custom-scrolltop-3d:hover .scrolltop-inner {
  transform: translateY(-5px) scale(1.08) rotate(-5deg);
  box-shadow:
    0 15px 35px rgba(112, 0, 255, 0.5),
    0 0 25px rgba(0, 240, 255, 0.5);
}

.custom-scrolltop-3d:active .scrolltop-inner {
  transform: translateY(-1px) scale(0.96);
}

.custom-scrolltop-3d i {
  font-size: 1.15rem;
  color: white;
}

@media (max-width: 768px) {
  .cursor-spotlight-3d {
    display: none;
  }
  .custom-scrolltop-3d {
    bottom: 1.5rem;
    right: 1.5rem;
    width: 2.8rem;
    height: 2.8rem;
  }
}
</style>
