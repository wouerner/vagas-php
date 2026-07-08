<script setup>
import { ref, computed } from 'vue'
import { useJobs } from '../stores/jobs'

const { approved } = useJobs()
const search = ref('')
const limit = ref(3)
const selectedJob = ref(null)

const filtered = computed(() => {
  if (!search.value) return approved.value
  const q = search.value.toLowerCase()
  return approved.value.filter(j => j.title.toLowerCase().includes(q))
})

const visible = computed(() => filtered.value.slice(0, limit.value))

function showMore() {
  limit.value += 3
}

function daysAgo(date) {
  const diff = Date.now() - new Date(date).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Hoje'
  if (days === 1) return 'Ontem'
  return `Há ${days} dias`
}
</script>

<template>
  <div class="job-list">
    <h2 class="list-title">Vagas Disponíveis</h2>

    <div class="search-box">
      <svg class="search-icon" viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
        <path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clip-rule="evenodd" />
      </svg>
      <input
        v-model="search"
        type="text"
        placeholder="Pesquisar vagas..."
        class="search-input"
      />
    </div>

    <g-stack gap="md" v-if="visible.length">
      <div
        v-for="job in visible"
        :key="job.id"
        class="job-card"
        @click="selectedJob = job"
      >
        <h3 class="job-title">{{ job.title }}</h3>

        <p v-if="job.framework" class="job-framework">
          <span class="fw-label">Framework:</span> {{ job.framework }}
        </p>

        <a :href="job.link" target="_blank" rel="noopener noreferrer" class="job-link" @click.stop>
          <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
            <path fill-rule="evenodd" d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z" clip-rule="evenodd" />
            <path fill-rule="evenodd" d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z" clip-rule="evenodd" />
          </svg>
          Candidatar-se
        </a>

        <p class="job-date">{{ daysAgo(job.createdAt) }}</p>
      </div>

      <button
        v-if="filtered.length > limit"
        class="btn-show-more"
        @click="showMore"
      >
        Ver mais ({{ filtered.length - limit }} restantes)
      </button>
    </g-stack>

    <!-- Modal de detalhes -->
    <Teleport to="body">
      <div v-if="selectedJob" class="modal-overlay" @click="selectedJob = null">
        <div class="modal-content" @click.stop>
          <button class="modal-close" @click="selectedJob = null">
            <svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>

          <h3 class="modal-title">{{ selectedJob.title }}</h3>

          <div class="modal-body">
            <div class="modal-field">
              <span class="modal-label">Link</span>
              <a :href="selectedJob.link" target="_blank" rel="noopener noreferrer" class="modal-link">
                {{ selectedJob.link }}
              </a>
            </div>

            <div v-if="selectedJob.framework" class="modal-field">
              <span class="modal-label">Framework PHP</span>
              <span class="modal-value">{{ selectedJob.framework }}</span>
            </div>

            <div class="modal-field">
              <span class="modal-label">Data de cadastro</span>
              <span class="modal-value">{{ daysAgo(selectedJob.createdAt) }}</span>
            </div>
          </div>

          <a :href="selectedJob.link" target="_blank" rel="noopener noreferrer" class="modal-apply" @click.stop>
            Candidatar-se
          </a>
        </div>
      </div>
    </Teleport>

    <div v-if="!visible.length" class="empty">
      <p v-if="search && approved.length">Nenhuma vaga encontrada para "{{ search }}"</p>
      <p v-else>Nenhuma vaga disponível no momento.</p>
    </div>
  </div>
</template>

<style scoped>
.job-list {
  width: 100%;
}

.list-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #fff;
  margin: 0 0 12px;
  text-align: center;
}

.search-box {
  position: relative;
  width: 100%;
  margin-bottom: 12px;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.3);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 12px 14px 12px 40px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.9rem;
  font-family: inherit;
  outline: none;
  transition: all 0.3s ease;
}

.search-input:focus {
  border-color: rgba(96, 165, 250, 0.35);
  background: rgba(0, 0, 0, 0.3);
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.3);
}

.job-card {
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  border-radius: 14px;
  padding: 20px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.job-card:hover {
  background: rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 255, 255, 0.18);
}

.job-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #fff;
  margin: 0;
}

.job-framework {
  margin: 8px 0 4px;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
}

.fw-label {
  color: rgba(251, 146, 60, 0.7);
  font-weight: 600;
}

.job-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 12px 0 8px;
  color: #60a5fa;
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
}

.job-link:hover {
  color: #93c5fd;
  text-decoration: underline;
}

.job-date {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.8rem;
  margin: 0;
}

.btn-show-more {
  width: 100%;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.15);
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.85rem;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-show-more:hover {
  background: rgba(0, 0, 0, 0.25);
  color: rgba(255, 255, 255, 0.7);
  border-color: rgba(255, 255, 255, 0.12);
}

.empty {
  text-align: center;
  color: rgba(255, 255, 255, 0.55);
  padding: 40px 0;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-content {
  background: #1a1a2e;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  padding: 32px;
  width: 100%;
  max-width: 480px;
  position: relative;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: none;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.5);
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-close:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.modal-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding-right: 36px;
}

.modal-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.modal-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.modal-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.modal-value {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}

.modal-link {
  font-size: 0.9rem;
  color: #60a5fa;
  text-decoration: none;
  word-break: break-all;
}

.modal-link:hover {
  text-decoration: underline;
  color: #93c5fd;
}

.modal-apply {
  display: block;
  width: 100%;
  padding: 14px 24px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #60a5fa, #3b82f6);
  color: #fff;
  font-size: 0.95rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.3px;
  text-align: center;
  text-decoration: none;
}

.modal-apply:hover {
  background: linear-gradient(135deg, #93c5fd, #60a5fa);
  box-shadow: 0 4px 20px rgba(96, 165, 250, 0.35);
  transform: translateY(-1px);
}
</style>
