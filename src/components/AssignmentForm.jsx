import { useState } from 'react'
import { PRIORITIES, STATUSES } from '../lib/assignments.js'

const EMPTY_VALUES = {
  title: '',
  course: '',
  dueDate: '',
  status: 'not-started',
  priority: 'medium',
}

export default function AssignmentForm({ onAdd }) {
  const [values, setValues] = useState(EMPTY_VALUES)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => {
      if (!prev[name]) {
        return prev
      }
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!values.title.trim()) {
      nextErrors.title = 'Enter a title for this assignment.'
    }
    if (!values.course.trim()) {
      nextErrors.course = 'Enter the course this belongs to.'
    }
    if (!values.dueDate) {
      nextErrors.dueDate = 'Pick a due date.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onAdd(values)
    setValues(EMPTY_VALUES)
    setErrors({})
  }

  return (
    <section className="form-band">
      <p className="label band-label">ADD AN ASSIGNMENT</p>

      <form className="form-block" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field field-wide">
            <label className="label field-label" htmlFor="assignment-title">
              Title
            </label>
            <input
              id="assignment-title"
              name="title"
              type="text"
              maxLength={80}
              autoComplete="off"
              value={values.title}
              onChange={handleChange}
              aria-invalid={errors.title ? 'true' : undefined}
              aria-describedby={errors.title ? 'assignment-title-error' : undefined}
            />
            {errors.title ? (
              <p className="field-error" id="assignment-title-error" role="alert">
                {errors.title}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label className="label field-label" htmlFor="assignment-course">
              Course
            </label>
            <input
              id="assignment-course"
              name="course"
              type="text"
              maxLength={40}
              autoComplete="off"
              value={values.course}
              onChange={handleChange}
              aria-invalid={errors.course ? 'true' : undefined}
              aria-describedby={errors.course ? 'assignment-course-error' : undefined}
            />
            {errors.course ? (
              <p className="field-error" id="assignment-course-error" role="alert">
                {errors.course}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label className="label field-label" htmlFor="assignment-due">
              Due date
            </label>
            <input
              id="assignment-due"
              name="dueDate"
              type="date"
              value={values.dueDate}
              onChange={handleChange}
              aria-invalid={errors.dueDate ? 'true' : undefined}
              aria-describedby={
                errors.dueDate ? 'assignment-due-error' : 'assignment-due-hint'
              }
            />
            {errors.dueDate ? (
              <p className="field-error" id="assignment-due-error" role="alert">
                {errors.dueDate}
              </p>
            ) : (
              <p className="field-hint" id="assignment-due-hint">
                Format: YYYY-MM-DD
              </p>
            )}
          </div>

          <div className="field">
            <label className="label field-label" htmlFor="assignment-status">
              Status
            </label>
            <select
              id="assignment-status"
              name="status"
              value={values.status}
              onChange={handleChange}
            >
              {STATUSES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="label field-label" htmlFor="assignment-priority">
              Priority
            </label>
            <select
              id="assignment-priority"
              name="priority"
              value={values.priority}
              onChange={handleChange}
            >
              {PRIORITIES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="button button-primary" type="submit">
          Add assignment
        </button>
      </form>
    </section>
  )
}
