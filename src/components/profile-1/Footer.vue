<template>
  <footer class="footer-3d">
    <div class="footer-container">
      <div class="footer-left">
        <span class="footer-brand">Ravy Reaksmey</span>
        <span class="footer-role">Senior Software Developer</span>
      </div>

      <div class="footer-center">
        <div class="tech-stack-indicator">
          <span class="stack-dot"></span>
          <span>Architected with .NET, Kafka, Vue 3 & 3D WebGL</span>
        </div>
      </div>

      <div class="footer-right">
        <p class="copyright">
          &copy; {{ currentYear }} Ravy Reaksmey. Built with precision & scale.
        </p>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.footer-3d {
  position: relative;
  z-index: 10;
  border-top: 1px solid var(--border);
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 2.5rem 1.5rem;
  margin-top: 2rem;
}

.footer-container {
  max-width: 1240px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.footer-left {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.footer-brand {
  font-size: 1.15rem;
  font-weight: 800;
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.footer-role {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.footer-center {
  display: flex;
  align-items: center;
}

.tech-stack-indicator {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem 0.95rem;
  border-radius: 50px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  font-size: 0.8rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.stack-dot {
  width: 7px;
  height: 7px;
  background: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--accent);
}

.footer-right {
  display: flex;
  align-items: center;
}

.copyright {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
    align-items: center;
  }
}
</style>
