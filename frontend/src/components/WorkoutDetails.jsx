import { useState } from 'react';
import { useWorkoutsContext } from '../hooks/useWorkoutsContext';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function formatWorkoutDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return 'Just now';
  }
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function WorkoutDetails({ workout }) {
  const { dispatch } = useWorkoutsContext();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/workouts/${workout._id}`, {
        method: 'DELETE',
      });
      const json = await response.json().catch(() => ({}));

      if (!response.ok) {
        dispatch({
          type: 'SET_ERROR',
          payload: json.error || 'Failed to delete workout.',
        });
        return;
      }

      dispatch({ type: 'DELETE_WORKOUT', payload: json });
    } catch {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Unable to connect to the server. Please check if the backend is running.',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <article className="workout-card">
      <div className="workout-card-header">
        <h3 className="workout-title">{workout.title}</h3>
        <button
          type="button"
          className="delete-button"
          onClick={handleDelete}
          disabled={isDeleting}
          aria-label={`Delete ${workout.title}`}
          title="Delete workout"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>

      <div className="workout-metrics">
        <p className="workout-metric">
          <span className="metric-label">Load:</span>{' '}
          <span className="metric-value">{workout.load} kg</span>
        </p>
        <p className="workout-metric">
          <span className="metric-label">Reps:</span>{' '}
          <span className="metric-value">{workout.reps}</span>
        </p>
      </div>

      <p className="workout-date">{formatWorkoutDate(workout.createdAt)}</p>
    </article>
  );
}

export default WorkoutDetails;
