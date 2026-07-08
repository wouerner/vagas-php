import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFeedback = defineStore('feedback', () => {
  const messages = ref([])
  let nextId = 0

  function add(type, text, duration = 4000) {
    const id = ++nextId
    messages.value.push({ id, type, text })
    setTimeout(() => dismiss(id), duration)
  }

  function success(text) { add('success', text) }
  function error(text) { add('error', text) }
  function warning(text) { add('warning', text) }
  function info(text) { add('info', text) }

  function dismiss(id) {
    const idx = messages.value.findIndex(m => m.id === id)
    if (idx !== -1) messages.value.splice(idx, 1)
  }

  return { messages, success, error, warning, info, dismiss }
})
