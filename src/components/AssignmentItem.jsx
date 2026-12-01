import { PRIORITIES, STATUSES } from '../lib/assignments.js'

export default function AssignmentItem({
  assignment,
  onStatusChange,
  onPriorityChange,
  onDelete,
}) {
  const { id, title, course, dueDate, status, priority, overdue } = assignment
  const isDone = status === 'done'

  return (
    <li className={`card${isDone ? ' card-done' : ''}`}>
      <p className="card-title-row">
        <span className="card-title">{title}</span>
        {overdue ? <span className="chip chip-overdue">OVERDUE</span> : null}
      </p>

      <p className="card-meta">
        <span className="label">{course}</span>
        <span className="card-due">
          DUE <span className={overdue ? 'card-due-overdue' : ''}>{dueDate}</span>
        </span>
      </p>

      <div className="card-controls">
        <span className="control">
          <label className="label field-label" htmlFor={`status-${id}`}>
            Status
          </label>
          <select
            id={`status-${id}`}
            name="status"
            value={status}
            onChange={(event) => onStatusChange(id, event.target.value)}
          >
            {STATUSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </span>

        <span className="control">
          <label className="label field-label" htmlFor={`priority-${id}`}>
            Priority
          </label>
          <select
            id={`priority-${id}`}
            name="priority"
            value={priority}
            onChange={(event) => onPriorityChange(id, event.target.value)}
          >
            {PRIORITIES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </span>

        <button
          className="button button-delete"
          type="button"
          aria-label={`Delete ${title}`}
          onClick={() => onDelete(id)}
        >
          DELETE
        </button>
      </div>
    </li>
  )
}
