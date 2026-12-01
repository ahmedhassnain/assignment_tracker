import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import AssignmentForm from './components/AssignmentForm.jsx'
import AssignmentList from './components/AssignmentList.jsx'
import { createAssignment, isOverdue, sortAssignments } from './lib/assignments.js'
import { loadAssignments, saveAssignments } from './lib/storage.js'

export default function App() {
  const [assignments, setAssignments] = useState([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setAssignments(loadAssignments())
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (!isLoaded) {
      return
    }
    saveAssignments(assignments)
  }, [assignments, isLoaded])

  function handleAdd(fields) {
    const assignment = createAssignment(fields)
    setAssignments((prev) => [...prev, assignment])
  }

  function handleStatusChange(id, status) {
    setAssignments((prev) =>
      prev.map((assignment) =>
        assignment.id === id ? { ...assignment, status } : assignment,
      ),
    )
  }

  function handlePriorityChange(id, priority) {
    setAssignments((prev) =>
      prev.map((assignment) =>
        assignment.id === id ? { ...assignment, priority } : assignment,
      ),
    )
  }

  function handleDelete(id) {
    setAssignments((prev) => prev.filter((assignment) => assignment.id !== id))
  }

  const sorted = sortAssignments(assignments)
  const overdueCount = sorted.filter(isOverdue).length
  const view = sorted.map((assignment) => ({
    ...assignment,
    overdue: isOverdue(assignment),
  }))
  const countLabel = `${assignments.length} ${
    assignments.length === 1 ? 'ASSIGNMENT' : 'ASSIGNMENTS'
  }`

  return (
    <>
      <a className="skip-link" href="#assignment-list">
        Skip to assignments
      </a>

      <main className="page">
        <Header />

        <AssignmentForm onAdd={handleAdd} />

        <section className="list-band" id="assignment-list">
          <p className="label counter" aria-live="polite" aria-atomic="true">
            {countLabel} · {overdueCount} OVERDUE
          </p>
          <AssignmentList
            assignments={view}
            onStatusChange={handleStatusChange}
            onPriorityChange={handlePriorityChange}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </>
  )
}
