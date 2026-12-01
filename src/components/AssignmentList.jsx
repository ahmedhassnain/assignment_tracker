import AssignmentItem from './AssignmentItem.jsx'
import EmptyState from './EmptyState.jsx'

export default function AssignmentList({
  assignments,
  onStatusChange,
  onPriorityChange,
  onDelete,
}) {
  if (assignments.length === 0) {
    return <EmptyState />
  }

  return (
    <ul className="card-list">
      {assignments.map((assignment) => (
        <AssignmentItem
          key={assignment.id}
          assignment={assignment}
          onStatusChange={onStatusChange}
          onPriorityChange={onPriorityChange}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
