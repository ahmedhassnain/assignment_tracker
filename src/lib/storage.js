export const STORAGE_KEY = 'deadline-docket.assignments.v1'

const STATUS_VALUES = ['not-started', 'in-progress', 'done']
const PRIORITY_VALUES = ['low', 'medium', 'high']

export function isValidAssignment(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }

  return (
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.title === 'string' &&
    typeof value.course === 'string' &&
    typeof value.dueDate === 'string' &&
    STATUS_VALUES.includes(value.status) &&
    PRIORITY_VALUES.includes(value.priority) &&
    typeof value.createdAt === 'string'
  )
}

export function loadAssignments() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return []
  }

  let raw
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch (error) {
    console.warn('Deadline Docket could not read saved assignments.', error)
    return []
  }

  if (raw === null) {
    return []
  }

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      console.warn('Deadline Docket found saved data in an unexpected shape.')
      return []
    }
    return parsed.filter(isValidAssignment)
  } catch (error) {
    console.warn('Deadline Docket could not read saved assignments.', error)
    return []
  }
}

export function saveAssignments(list) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch (error) {
    console.warn('Deadline Docket could not save assignments.', error)
  }
}
