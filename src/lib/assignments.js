export const STATUSES = [
  { value: 'not-started', label: 'Not started' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

export const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

const STATUS_VALUES = STATUSES.map((item) => item.value)
const PRIORITY_VALUES = PRIORITIES.map((item) => item.value)

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }

export function makeId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `a_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

function isValidDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }
  const date = new Date(`${value}T00:00:00`)
  return !Number.isNaN(date.getTime())
}

export function createAssignment(fields = {}) {
  return {
    id: makeId(),
    title: String(fields.title ?? '').trim(),
    course: String(fields.course ?? '').trim(),
    dueDate: String(fields.dueDate ?? ''),
    status: STATUS_VALUES.includes(fields.status) ? fields.status : 'not-started',
    priority: PRIORITY_VALUES.includes(fields.priority) ? fields.priority : 'medium',
    createdAt: new Date().toISOString(),
  }
}

export function sortAssignments(list) {
  return [...list].sort((a, b) => {
    const aValid = isValidDateString(a.dueDate)
    const bValid = isValidDateString(b.dueDate)

    if (aValid !== bValid) {
      return aValid ? -1 : 1
    }

    if (aValid && bValid && a.dueDate !== b.dueDate) {
      return a.dueDate < b.dueDate ? -1 : 1
    }

    const aRank = PRIORITY_RANK[a.priority] ?? 1
    const bRank = PRIORITY_RANK[b.priority] ?? 1

    if (aRank !== bRank) {
      return aRank - bRank
    }

    return String(a.createdAt).localeCompare(String(b.createdAt))
  })
}

export function todayLocalDate() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function isOverdue(assignment) {
  if (assignment.status === 'done') {
    return false
  }
  if (!isValidDateString(assignment.dueDate)) {
    return false
  }
  return assignment.dueDate < todayLocalDate()
}
