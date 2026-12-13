import { useState } from 'react';
import { useWorkoutsContext } from '../hooks/useWorkoutsContext';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function WorkoutForm() {
  const { dispatch } = useWorkoutsContext();
  const [title, setTitle] = useState('');
  const [load, setLoad] = useState('');
  const [reps, setReps] = useState('');
  const [error, setError] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const missing = [];
    if (!title.trim()) missing.push('title');
    if (load === '') missing.push('load');
    if (reps === '') missing.push('reps');

    if (missing.length > 0) {
      setEmptyFields(missing);
      setError('Please fill in all required fields.');
      return;
    }

    const parsedLoad = Number(load);
    if (!Number.isFinite(parsedLoad) || parsedLoad < 0) {
      setEmptyFields(['load']);
      setError('Load must be a valid non-negative number.');
      return;
    }

    const parsedReps = Number(reps);
    if (!Number.isFinite(parsedReps) || parsedReps <= 0) {
      setEmptyFields(['reps']);
      setError('Reps must be a valid positive number.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setEmptyFields([]);

    try {
      const response = await fetch(`${API_BASE_URL}/api/workouts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          load: parsedLoad,
          reps: parsedReps,
        }),
      });

      const json = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(json.error || 'Failed to add workout.');
        setEmptyFields(Array.isArray(json.emptyFields) ? json.emptyFields : []);
        return;
      }

      setTitle('');
      setLoad('');
      setReps('');
      setError(null);
      setEmptyFields([]);
      dispatch({ type: 'CREATE_WORKOUT', payload: json });
    } catch {
      setError('Unable to connect to the server. Please check if the backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="workout-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-heading">Add a New Workout</h2>

      <div className="form-group">
        <label htmlFor="workout-title">Workout Title</label>
        <input
          id="workout-title"
          type="text"
          placeholder="e.g., Bench Press"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={emptyFields.includes('title') ? 'input-error' : ''}
        />
      </div>

      <div className="form-group">
        <label htmlFor="workout-load">Load (in kg)</label>
        <input
          id="workout-load"
          type="number"
          min="0"
          placeholder="e.g., 50"
          value={load}
          onChange={(e) => setLoad(e.target.value)}
          className={emptyFields.includes('load') ? 'input-error' : ''}
        />
      </div>

      <div className="form-group">
        <label htmlFor="workout-reps">Reps</label>
        <input
          id="workout-reps"
          type="number"
          min="1"
          placeholder="e.g., 10"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
          className={emptyFields.includes('reps') ? 'input-error' : ''}
        />
      </div>

      <button type="submit" className="submit-button" disabled={isSubmitting}>
        {isSubmitting ? 'Adding...' : 'Add Workout'}
      </button>

      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}
    </form>
  );
}

export default WorkoutForm;
