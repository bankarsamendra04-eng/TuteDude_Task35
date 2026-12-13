import { useEffect } from 'react';
import Navbar from './components/Navbar';
import WorkoutDetails from './components/WorkoutDetails';
import WorkoutForm from './components/WorkoutForm';
import { useWorkoutsContext } from './hooks/useWorkoutsContext';
import './App.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function App() {
  const { workouts, isLoading, error, dispatch } = useWorkoutsContext();

  useEffect(() => {
    const controller = new AbortController();

    const fetchWorkouts = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });

      try {
        const response = await fetch(`${API_BASE_URL}/api/workouts`, {
          signal: controller.signal,
        });
        const json = await response.json().catch(() => ({}));

        if (!response.ok) {
          dispatch({
            type: 'SET_ERROR',
            payload: json.error || 'Failed to load workouts.',
          });
          return;
        }

        dispatch({ type: 'SET_WORKOUTS', payload: json });
      } catch (err) {
        if (err.name === 'AbortError') return;
        dispatch({
          type: 'SET_ERROR',
          payload: 'Unable to connect to the server. Please check if the backend is running.',
        });
      }
    };

    fetchWorkouts();

    return () => controller.abort();
  }, [dispatch]);

  return (
    <div className="app-shell">
      <Navbar />

      <main className="app-main">
        <div className="dashboard-grid">
          <section className="workouts-section" aria-labelledby="workouts-heading">
            <div className="section-header">
              <h2 id="workouts-heading" className="section-heading">
                My Workouts
              </h2>
              <p className="section-description">
                Keep track of your exercises, load in kilograms, and repetitions.
              </p>
            </div>

            {error && (
              <div className="status-error" role="alert">
                {error}
              </div>
            )}

            {isLoading ? (
              <div className="loading-state" aria-live="polite">
                Loading workouts...
              </div>
            ) : workouts.length > 0 ? (
              <div className="workouts-list">
                {workouts.map((workout) => (
                  <WorkoutDetails key={workout._id} workout={workout} />
                ))}
              </div>
            ) : (
              !error && (
                <div className="empty-state">
                  <p className="empty-state-title">No workouts added yet</p>
                  <p className="empty-state-text">
                    Use the form to log your first workout.
                  </p>
                </div>
              )
            )}
          </section>

          <aside className="form-section" aria-label="Add workout">
            <WorkoutForm />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
