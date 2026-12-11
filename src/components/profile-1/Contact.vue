<template>
  <section id="contact" class="contact">
    <div class="section-header-3d" data-aos="fade-down" data-aos-duration="1000">
      <span class="section-eyebrow">Connect & Collaborate</span>
      <h2>Get In Touch</h2>
      <div class="header-divider-3d"></div>
      <p class="section-subtitle">
        Have an exciting project, architectural challenge, or senior opportunity? Let's discuss building something exceptional.
      </p>
    </div>

    <!-- 3D Contact Terminal Hub -->
    <div class="contact-hub-wrapper">
      <div class="contact-terminal-3d" ref="terminalRef" data-aos="zoom-in" data-aos-duration="1200">
        <!-- Terminal Header Bar -->
        <div class="terminal-bar">
          <div class="terminal-dots">
            <span class="dot-red"></span>
            <span class="dot-yellow"></span>
            <span class="dot-green"></span>
          </div>
          <span class="terminal-title">contact-daemon // encrypted-channel</span>
          <div class="terminal-status">
            <span class="live-dot"></span>
            <span>ONLINE</span>
          </div>
        </div>

        <div class="terminal-content">
          <!-- Direct Channels Grid -->
          <div class="channels-grid-3d">
            <!-- Email 3D Card -->
            <div class="channel-card-3d" @click="copyToClipboard(email, 'email')">
              <div class="channel-icon-stage">
                <i class="fas fa-envelope"></i>
              </div>
              <div class="channel-info">
                <span class="channel-type">Email Address</span>
                <a :href="`mailto:${email}`" class="channel-val" @click.stop>{{ email }}</a>
              </div>
              <button class="copy-pill-btn" :title="'Click to copy'">
                <i :class="copiedField === 'email' ? 'fas fa-check text-green' : 'far fa-copy'"></i>
                <span>{{ copiedField === 'email' ? 'Copied!' : 'Copy' }}</span>
              </button>
            </div>

            <!-- Phone 3D Card -->
            <div class="channel-card-3d" @click="copyToClipboard(phone, 'phone')">
              <div class="channel-icon-stage">
                <i class="fas fa-phone-alt"></i>
              </div>
              <div class="channel-info">
                <span class="channel-type">Direct Phone / Signal</span>
                <a :href="`tel:${phone.replace(/\s+/g, '')}`" class="channel-val" @click.stop>
                  {{ phone }}
                </a>
              </div>
              <button class="copy-pill-btn" :title="'Click to copy'">
                <i :class="copiedField === 'phone' ? 'fas fa-check text-green' : 'far fa-copy'"></i>
                <span>{{ copiedField === 'phone' ? 'Copied!' : 'Copy' }}</span>
              </button>
            </div>

            <!-- Location 3D Card -->
            <div class="channel-card-3d">
              <div class="channel-icon-stage">
                <i class="fas fa-map-marked-alt"></i>
              </div>
              <div class="channel-info">
                <span class="channel-type">Base Location</span>
                <span class="channel-val">Phnom Penh, Cambodia (UTC+7)</span>
              </div>
            </div>
          </div>

          <!-- Telegram Hologram QR Stage -->
          <div class="telegram-hologram-stage">
            <div class="qr-holo-card-3d" ref="qrCardRef">
              <div class="qr-scanline"></div>
              <div class="qr-image-wrapper">
                <img
                  src="/img/my-img/telegram-qr.png"
                  alt="Telegram QR Code"
                  class="telegram-qr-img"
                />
              </div>
              <div class="qr-meta">
                <i class="fab fa-telegram-plane"></i>
                <span>@rxm3y</span>
              </div>
            </div>

            <div class="telegram-action-box">
              <h4>Direct Instant Messaging</h4>
              <p>
                Scan the code or connect directly on Telegram
                <strong class="telegram-handle">@rxm3y</strong> for real-time discussions.
              </p>
              <a
                href="https://t.me/rxm3y"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-3d btn-telegram-3d"
              >
                <i class="fab fa-telegram-plane"></i>
                <span>Open Telegram (@rxm3y)</span>
              </a>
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

const email = 'reaksmey.contact@gmail.com'
const phone = '+855 81514641'

const copiedField = ref<string | null>(null)
const terminalRef = ref<HTMLElement | null>(null)
const qrCardRef = ref<HTMLElement | null>(null)
let cleanups: (() => void)[] = []

onMounted(() => {
  if (terminalRef.value) {
    cleanups.push(
      init3dTilt(terminalRef.value, {
        maxTilt: 6,
        perspective: 1200,
        scale: 1.01,
        speed: 0.1,
      })
    )
  }

  if (qrCardRef.value) {
    cleanups.push(
      init3dTilt(qrCardRef.value, {
        maxTilt: 15,
        perspective: 800,
        scale: 1.05,
        speed: 0.15,
      })
    )
  }
})

onUnmounted(() => {
  cleanups.forEach((c) => c())
})

const copyToClipboard = (text: string, field: string) => {
  navigator.clipboard.writeText(text).then(() => {
    copiedField.value = field
    setTimeout(() => {
      copiedField.value = null
    }, 2200)
  })
}
</script>

<style scoped>
.contact {
  padding: 6rem 1.5rem 8rem;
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

/* 3D Contact Terminal Hub */
.contact-hub-wrapper {
  max-width: 900px;
  margin: 0 auto;
  perspective: 1200px;
}

.contact-terminal-3d {
  background: var(--glass-bg);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  overflow: hidden;
  box-shadow:
    0 25px 60px rgba(0, 0, 0, 0.25),
    0 0 40px rgba(0, 240, 255, 0.12),
    0 1px 0 rgba(255, 255, 255, 0.15) inset;
  transform-style: preserve-3d;
}

/* Terminal Titlebar */
.terminal-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1.5rem;
  background: var(--bg-tertiary);
  border-bottom: 1px solid var(--border);
}

.terminal-dots {
  display: flex;
  gap: 0.45rem;
}

.terminal-dots span {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}

.dot-red {
  background: #ff5f56;
}
.dot-yellow {
  background: #ffbd2e;
}
.dot-green {
  background: #27c93f;
}

.terminal-title {
  font-size: 0.8rem;
  font-family: monospace;
  color: var(--text-secondary);
  letter-spacing: 0.5px;
}

.terminal-status {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: #00ff88;
}

.live-dot {
  width: 7px;
  height: 7px;
  background: #00ff88;
  border-radius: 50%;
  box-shadow: 0 0 8px #00ff88;
}

/* Terminal Content */
.terminal-content {
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  transform: translateZ(20px);
}

/* Channels Grid */
.channels-grid-3d {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.channel-card-3d {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.25rem 1.5rem;
  border-radius: 18px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.channel-card-3d:hover {
  background: var(--glass-bg);
  border-color: var(--accent);
  transform: translateX(8px);
  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.15),
    0 0 20px rgba(0, 240, 255, 0.2);
}

.channel-icon-stage {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  font-size: 1.25rem;
  flex-shrink: 0;
}

.channel-info {
  flex: 1;
}

.channel-type {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.2rem;
}

.channel-val {
  display: block;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary) !important;
  text-decoration: none;
  font-family: 'Plus Jakarta Sans', sans-serif;
  transition: color 0.25s ease;
}

.channel-val:hover {
  color: var(--accent) !important;
}

.copy-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.95rem;
  border-radius: 50px;
  background: var(--glass-bg);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
}

.channel-card-3d:hover .copy-pill-btn {
  border-color: var(--accent);
  color: var(--accent);
}

.text-green {
  color: #00ff88 !important;
}

/* Telegram Hologram Stage */
.telegram-hologram-stage {
  display: flex;
  align-items: center;
  gap: 2.5rem;
  padding: 2rem;
  border-radius: 22px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
}

.qr-holo-card-3d {
  position: relative;
  width: 170px;
  padding: 12px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.25),
    0 0 25px rgba(0, 240, 255, 0.3);
  transform-style: preserve-3d;
  cursor: grab;
  flex-shrink: 0;
}

.qr-scanline {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: #00f0ff;
  box-shadow: 0 0 10px #00f0ff;
  border-radius: 3px;
  animation: qrScan 3s ease-in-out infinite alternate;
  pointer-events: none;
}

@keyframes qrScan {
  0% {
    top: 5%;
  }
  100% {
    top: 92%;
  }
}

.qr-image-wrapper {
  transform: translateZ(15px);
}

.telegram-qr-img {
  width: 100%;
  display: block;
  border-radius: 10px;
}

.qr-meta {
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: #0284c7;
  transform: translateZ(10px);
}

.telegram-action-box {
  flex: 1;
}

.telegram-action-box h4 {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.telegram-action-box p {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.telegram-handle {
  color: var(--accent);
  font-weight: 700;
}

.btn-3d {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.8rem 1.65rem;
  border-radius: 50px;
  font-size: 0.96rem;
  font-weight: 700;
  font-family: 'Plus Jakarta Sans', sans-serif;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  border: none;
}

.btn-telegram-3d {
  background: linear-gradient(135deg, #0088cc 0%, #00b4d8 100%);
  color: #fff !important;
  box-shadow: 0 8px 25px rgba(0, 136, 204, 0.35);
}

.btn-telegram-3d:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 12px 30px rgba(0, 180, 216, 0.45);
}

/* Responsive */
@media (max-width: 768px) {
  .contact {
    padding: 4rem 1rem 6rem;
  }
  .terminal-content {
    padding: 1.5rem;
    gap: 2rem;
  }
  .telegram-hologram-stage {
    flex-direction: column;
    text-align: center;
    gap: 1.75rem;
    padding: 1.5rem;
  }
  .channel-val {
    font-size: 0.95rem;
  }
}
</style>
