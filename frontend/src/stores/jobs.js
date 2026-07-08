import { reactive, computed } from 'vue'

const STORAGE_KEY = 'vagas-list'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data = raw ? JSON.parse(raw) : []
    let changed = false
    data.forEach(job => {
      if (!job.status) {
        job.status = 'approved'
        changed = true
      }
    })
    if (changed) localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return data
  } catch {
    return []
  }
}

const jobs = reactive(load())

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs))
}

export function useJobs() {
  function add(job) {
    jobs.unshift({
      id: Date.now() + Math.random(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      ...job
    })
    save()
  }

  function approve(id) {
    const job = jobs.find(j => j.id === id)
    if (job) {
      job.status = 'approved'
      save()
    }
  }

  function remove(id) {
    const idx = jobs.findIndex(j => j.id === id)
    if (idx !== -1) {
      jobs.splice(idx, 1)
      save()
    }
  }

  function update(id, data) {
    const job = jobs.find(j => j.id === id)
    if (job) {
      Object.assign(job, data)
      save()
    }
  }

  const pending = computed(() => jobs.filter(j => j.status === 'pending'))
  const approved = computed(() => jobs.filter(j => j.status === 'approved' || !j.status))

  return { jobs, pending, approved, add, approve, remove, update }
}
