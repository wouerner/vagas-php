<script setup>
import { ref } from 'vue'
import { useJobs } from '../stores/jobs'
import { useFeedback } from '../stores/feedback'

const { jobs, pending, approve, remove, update } = useJobs()
const feedback = useFeedback()

const frameworks = [
  'Laravel',
  'Symfony',
  'CakePHP',
  'CodeIgniter',
  'Yii',
  'Phalcon',
  'Slim',
  'Laminas / Zend',
  'FuelPHP',
  'Flight',
  'Outros'
]

const selectedJob = ref(null)
const fw = ref('')
const fwOther = ref('')

function openModal(job) {
  selectedJob.value = job
  fw.value = job.framework || ''
  fwOther.value = ''
}

function closeModal() {
  selectedJob.value = null
}

function handleApprove() {
  const job = selectedJob.value
  if (!job) return
  if (fw.value) {
    update(job.id, {
      framework: fw.value === 'Outros' ? fwOther.value : fw.value
    })
  }
  approve(job.id)
  feedback.success(`"${job.title}" aprovada!`)
  closeModal()
}

function handleSave() {
  const job = selectedJob.value
  if (!job) return
  if (fw.value) {
    update(job.id, {
      framework: fw.value === 'Outros' ? fwOther.value : fw.value
    })
  }
  feedback.success(`"${job.title}" atualizada!`)
  closeModal()
}

function handleDelete(job) {
  remove(job.id)
  feedback.info(`"${job.title}" removida.`)
  closeModal()
}

function handleQuickApprove(job) {
  approve(job.id)
  feedback.success(`"${job.title}" aprovada!`)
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
  <div class="admin-panel">
    <h2 class="admin-title">Admin</h2>

    <!-- Pendentes -->
    <section v-if="pending.length" class="section">
      <h3 class="section-title">
        Pendentes
        <span class="badge-count">{{ pending.length }}</span>
      </h3>
      <g-stack gap="md">
        <div
          v-for="job in pending"
          :key="job.id"
          class="card card-pending"
          @click="openModal(job)"
        >
          <div class="card-top">
            <div class="card-info">
              <h4 class="job-title">{{ job.title }}</h4>
              <a :href="job.link" target="_blank" rel="noopener noreferrer" class="job-link">{{ job.link }}</a>
            </div>
            <span class="job-date">{{ daysAgo(job.createdAt) }}</span>
          </div>
          <div class="card-actions">
            <button class="btn-approve" @click.stop="handleQuickApprove(job)">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              Aprovar
            </button>
            <button class="btn-reject" @click.stop="handleDelete(job)">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
              Rejeitar
            </button>
          </div>
        </div>
      </g-stack>
    </section>

    <section v-if="!pending.length" class="section">
      <p class="empty-section">Nenhuma vaga pendente.</p>
    </section>

    <!-- Todas as Vagas -->
    <section v-if="jobs.length" class="section">
      <h3 class="section-title">Todas as Vagas</h3>
      <div class="stack-sm">
        <div
          v-for="job in jobs"
          :key="'all-' + job.id"
          class="card card-all"
          @click="openModal(job)"
        >
          <div class="card-top">
            <div class="card-info">
              <div class="title-row">
                <h4 class="job-title">{{ job.title }}</h4>
                <span :class="['status-badge', job.status]">{{ job.status }}</span>
              </div>
              <p v-if="job.framework" class="job-framework">
                <span class="fw-label">Framework:</span> {{ job.framework }}
              </p>
              <a :href="job.link" target="_blank" rel="noopener noreferrer" class="job-link">{{ job.link }}</a>
            </div>
            <button class="btn-delete" @click.stop="handleDelete(job)" title="Remover vaga">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>
          </div>
          <div class="card-footer">
            <span class="job-date">{{ daysAgo(job.createdAt) }}</span>
          </div>
        </div>
      </div>
    </section>

    <div v-if="!jobs.length" class="empty-full">
      <p>Nenhuma vaga cadastrada.</p>
    </div>
  </div>

  <!-- Modal -->
  <Teleport to="body">
    <div v-if="selectedJob" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="closeModal">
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
          <div class="modal-field">
            <span class="modal-label">Data de cadastro</span>
            <span class="modal-value">{{ daysAgo(selectedJob.createdAt) }}</span>
          </div>
          <div class="modal-field">
            <label class="modal-label">Framework PHP</label>
            <select v-model="fw" class="modal-select">
              <option value="" disabled>Selecione um framework</option>
              <option v-for="item in frameworks" :key="item" :value="item">{{ item }}</option>
            </select>
            <input
              v-if="fw === 'Outros'"
              v-model="fwOther"
              placeholder="Qual framework?"
              class="modal-other"
            />
          </div>
        </div>

        <div class="modal-actions">
          <template v-if="selectedJob.status === 'pending'">
            <button class="modal-btn modal-btn-approve" @click="handleApprove">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              Aprovar
            </button>
            <button class="modal-btn modal-btn-reject" @click="handleDelete(selectedJob)">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
              Rejeitar
            </button>
          </template>
          <template v-else>
            <button class="modal-btn modal-btn-save" @click="handleSave">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              Salvar
            </button>
          </template>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.admin-panel {
  width: 100%;
}

.admin-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #a78bfa;
  margin: 0 0 16px;
  text-align: center;
}

.section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.badge-count {
  background: rgba(167, 139, 250, 0.2);
  color: #a78bfa;
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 10px;
}

.empty-section {
  color: rgba(255, 255, 255, 0.35);
  font-size: 0.85rem;
  margin: 0 0 20px;
}

.card {
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;
}

.card-pending {
  border: 1px solid rgba(167, 139, 250, 0.2);
  cursor: pointer;
}

.card-pending:hover {
  border-color: rgba(167, 139, 250, 0.35);
  background: rgba(0, 0, 0, 0.3);
}

.card-all {
  border: 1px solid rgba(255, 255, 255, 0.06);
  cursor: pointer;
}

.card-all:hover {
  border-color: rgba(255, 255, 255, 0.12);
  background: rgba(0, 0, 0, 0.3);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.card-info {
  flex: 1;
  min-width: 0;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.job-title {
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  margin: 0;
}

.status-badge {
  font-size: 0.65rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 8px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  flex-shrink: 0;
}

.status-badge.pending {
  background: rgba(251, 146, 60, 0.15);
  color: #fb923c;
  border: 1px solid rgba(251, 146, 60, 0.2);
}

.status-badge.approved {
  background: rgba(16, 185, 129, 0.15);
  color: #6ee7b7;
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.job-framework {
  margin: 4px 0;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
}

.fw-label {
  color: rgba(251, 146, 60, 0.7);
  font-weight: 600;
}

.job-link {
  display: block;
  color: rgba(255, 255, 255, 0.45);
  font-size: 0.8rem;
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.2s;
}

.job-link:hover {
  color: rgba(255, 255, 255, 0.7);
}

.job-date {
  color: rgba(255, 255, 255, 0.3);
  font-size: 0.75rem;
  white-space: nowrap;
  flex-shrink: 0;
}

.card-footer {
  margin-top: 8px;
}

.card-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.btn-approve,
.btn-reject {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 14px;
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.btn-approve {
  background: rgba(16, 185, 129, 0.2);
  color: #6ee7b7;
  border: 1px solid rgba(16, 185, 129, 0.25);
}

.btn-approve:hover {
  background: rgba(16, 185, 129, 0.35);
  border-color: rgba(16, 185, 129, 0.4);
}

.btn-reject {
  background: rgba(239, 68, 68, 0.15);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.btn-reject:hover {
  background: rgba(239, 68, 68, 0.3);
  border-color: rgba(239, 68, 68, 0.35);
}

.btn-delete {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.12);
  border-radius: 8px;
  color: #ef4444;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-delete:hover {
  background: rgba(239, 68, 68, 0.25);
  border-color: rgba(239, 68, 68, 0.3);
}

.stack-sm {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.empty-full {
  text-align: center;
  color: rgba(255, 255, 255, 0.4);
  padding: 40px 0;
}

/* Modal */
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
  color: #a78bfa;
  text-decoration: none;
  word-break: break-all;
}

.modal-link:hover {
  text-decoration: underline;
  color: #c4b5fd;
}

.modal-select {
  width: 100%;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(167, 139, 250, 0.3);
  border-radius: 10px;
  padding: 14px 16px;
  color: #fff;
  font-size: 0.95rem;
  font-family: inherit;
  outline: none;
  transition: all 0.2s ease;
  appearance: none;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23a78bfa' viewBox='0 0 20 20'%3E%3Cpath d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 40px;
}

.modal-select:focus {
  border-color: #a78bfa;
  box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.2);
}

.modal-select option {
  background: #1a1a2e;
  color: #fff;
}

.modal-other {
  width: 100%;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(167, 139, 250, 0.3);
  border-radius: 10px;
  padding: 14px 16px;
  color: #fff;
  font-size: 0.95rem;
  font-family: inherit;
  outline: none;
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.modal-other:focus {
  border-color: #a78bfa;
  box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.2);
}

.modal-other::placeholder {
  color: rgba(255, 255, 255, 0.35);
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.modal-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 20px;
  border: none;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.modal-btn-approve {
  background: linear-gradient(135deg, #10b981, #059669);
  color: #fff;
}

.modal-btn-approve:hover:not(:disabled) {
  background: linear-gradient(135deg, #34d399, #10b981);
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.3);
}

.modal-btn-reject {
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.25);
}

.modal-btn-reject:hover {
  background: rgba(239, 68, 68, 0.35);
  border-color: rgba(239, 68, 68, 0.4);
}

.modal-btn-save {
  background: linear-gradient(135deg, #60a5fa, #3b82f6);
  color: #fff;
}

.modal-btn-save:hover:not(:disabled) {
  background: linear-gradient(135deg, #93c5fd, #60a5fa);
  box-shadow: 0 4px 20px rgba(96, 165, 250, 0.3);
}
</style>
