<script setup>
import { ref, computed } from 'vue'
import RecruiterForm from './components/RecruiterForm.vue'
import JobList from './components/JobList.vue'
import AdminApproval from './components/AdminApproval.vue'
import FeedbackDisplay from './components/FeedbackDisplay.vue'

const activeTab = ref('recruiter')

const isRecruiter = computed(() => activeTab.value === 'recruiter')
const isAdmin = computed(() => activeTab.value === 'admin')

const tabs = [
  { id: 'recruiter', label: 'Tech Recruiter' },
  { id: 'admin', label: 'Admin' },
  { id: 'engineer', label: 'Engenheiro de Software' }
]
</script>

<template>
  <div class="app-layout">
    <div class="blob blob-1" :class="{ orange: isRecruiter, purple: isAdmin }" />
    <div class="blob blob-2" :class="{ orange: isRecruiter, purple: isAdmin }" />
    <div class="blob blob-3" :class="{ orange: isRecruiter, purple: isAdmin }" />

    <nav class="top-nav">
      <div class="nav-inner">
        <div class="brand">
          <svg class="brand-icon" :class="{ orange: isRecruiter, purple: isAdmin }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="brand-name" :class="{ orange: isRecruiter, purple: isAdmin }">Vagas</span>
        </div>

        <div class="nav-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            :class="['nav-tab', tab.id, { active: activeTab === tab.id }]"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </nav>

    <main class="main-content">
      <g-panel variant="default" padding="xl" class="glass-card">
        <div v-if="activeTab === 'recruiter'" key="recruiter"><RecruiterForm /></div>
        <div v-else-if="activeTab === 'admin'" key="admin"><AdminApproval /></div>
        <div v-else key="engineer"><JobList /></div>
      </g-panel>
    </main>

    <FeedbackDisplay />
  </div>
</template>

<style scoped>
.app-layout {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

@keyframes float-1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(20px, -30px) scale(1.05); }
  66% { transform: translate(-10px, 20px) scale(0.95); }
}

@keyframes float-2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(-25px, 20px) scale(0.95); }
  66% { transform: translate(15px, -25px) scale(1.05); }
}

@keyframes float-3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(15px, 15px) scale(1.03); }
}

.blob {
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
  transition: all 1.5s ease;
}

.blob-1 {
  width: 320px;
  height: 320px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  top: -120px;
  right: -80px;
  opacity: 0.4;
  animation: float-1 20s ease-in-out infinite;
}

.blob-1.orange {
  background: linear-gradient(135deg, #f97316, #ea580c);
  opacity: 0.55;
}

.blob-1.purple {
  background: linear-gradient(135deg, #a78bfa, #7c3aed);
  opacity: 0.45;
}

.blob-2 {
  width: 240px;
  height: 240px;
  background: linear-gradient(135deg, #60a5fa, #2563eb);
  bottom: -80px;
  left: -60px;
  opacity: 0.3;
  animation: float-2 25s ease-in-out infinite;
}

.blob-2.orange {
  background: linear-gradient(135deg, #fb923c, #ea580c);
  opacity: 0.45;
}

.blob-2.purple {
  background: linear-gradient(135deg, #c4b5fd, #8b5cf6);
  opacity: 0.35;
}

.blob-3 {
  width: 180px;
  height: 180px;
  background: linear-gradient(135deg, #93c5fd, #3b82f6);
  bottom: 50%;
  right: -60px;
  opacity: 0.25;
  animation: float-3 18s ease-in-out infinite;
}

.blob-3.orange {
  background: linear-gradient(135deg, #fdba74, #f97316);
  opacity: 0.4;
}

.blob-3.purple {
  background: linear-gradient(135deg, #ddd6fe, #a78bfa);
  opacity: 0.35;
}

/* Top Navigation */
.top-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 16px 24px;
  background: rgba(2, 4, 9, 0.75);
  backdrop-filter: blur(20px) saturate(1.4);
  -webkit-backdrop-filter: blur(20px) saturate(1.4);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.nav-inner {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.brand-icon {
  width: 24px;
  height: 24px;
  color: #93c5fd;
  transition: color 0.6s ease;
}

.brand-icon.orange {
  color: #fb923c;
}

.brand-icon.purple {
  color: #a78bfa;
}

.brand-name {
  font-size: 1.2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #fff 0%, #93c5fd 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: all 0.6s ease;
}

.brand-name.orange {
  background: linear-gradient(135deg, #fff 0%, #fb923c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-name.purple {
  background: linear-gradient(135deg, #fff 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-tabs {
  display: flex;
  gap: 4px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 3px;
}

.nav-tab {
  padding: 8px 20px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
  white-space: nowrap;
}

.nav-tab:hover {
  color: rgba(255, 255, 255, 0.85);
}

.nav-tab.active {
  color: #93c5fd;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  background: rgba(96, 165, 250, 0.25);
}

.nav-tab.recruiter.active {
  color: #f97316;
  background: rgba(251, 146, 60, 0.25);
}

.nav-tab.admin.active {
  color: #a78bfa;
  background: rgba(167, 139, 250, 0.2);
}

/* Main Content */
.main-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  position: relative;
  z-index: 1;
}

.glass-card {
  width: 100%;
  max-width: 520px;
}

:deep(.panel) {
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  background: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.10);
}
</style>
