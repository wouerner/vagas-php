<script setup>
import { reactive } from 'vue'
import { useJobs } from '../stores/jobs'
import { useFeedback } from '../stores/feedback'

const { add } = useJobs()
const feedback = useFeedback()

const form = reactive({
  title: '',
  link: ''
})

function submit() {
  if (!form.title || !form.link) {
    feedback.warning('Preencha o nome e o link da vaga')
    return
  }
  add({ ...form })
  feedback.success('Vaga cadastrada com sucesso!')
  form.title = ''
  form.link = ''
}
</script>

<template>
  <g-stack gap="md">
    <h2 class="form-title">Cadastrar Vaga</h2>

    <div class="input-group">
      <label class="field-label">Nome da vaga</label>
      <g-input v-model="form.title" placeholder="Ex: Desenvolvedor Front-end" variant="default" class="field" />
    </div>

    <div class="input-group">
      <label class="field-label">Link da vaga</label>
      <g-input v-model="form.link" placeholder="https://exemplo.com/vaga" variant="default" class="field" />
    </div>

    <button class="btn-submit" @click="submit">
      Cadastrar Vaga
    </button>
  </g-stack>
</template>

<style scoped>
.form-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #f97316;
  margin: 0;
  text-align: center;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.field-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.field {
  width: 100%;
}

:deep(.glass-input) {
  width: 100%;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(251, 146, 60, 0.25);
  border-radius: 10px;
  padding: 14px 16px;
  color: #fff;
  font-size: 0.95rem;
  font-family: inherit;
  outline: none;
  transition: all 0.3s ease;
}

:deep(.glass-input:focus) {
  border-color: #f97316;
  box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.2);
  background: rgba(0, 0, 0, 0.35);
}

:deep(.glass-input::placeholder) {
  color: rgba(255, 255, 255, 0.35);
}

.btn-submit {
  width: 100%;
  padding: 14px 24px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #f97316, #ea580c);
  color: #fff;
  font-size: 0.95rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.3px;
}

.btn-submit:hover {
  background: linear-gradient(135deg, #fb923c, #f97316);
  box-shadow: 0 4px 20px rgba(249, 115, 22, 0.35);
  transform: translateY(-1px);
}
</style>
