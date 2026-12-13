import { useReducer } from 'react';
import { WorkoutContext } from './workoutContextValue';

const workoutsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    case 'SET_WORKOUTS':
      return {
        ...state,
        workouts: action.payload,
        isLoading: false,
        error: null,
      };
    case 'CREATE_WORKOUT':
      return {
        ...state,
        workouts: [action.payload, ...state.workouts],
        error: null,
      };
    case 'DELETE_WORKOUT':
      return {
        ...state,
        workouts: state.workouts.filter((w) => w._id !== action.payload._id),
        error: null,
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };
    default:
      return state;
  }
};

export function WorkoutContextProvider({ children }) {
  const [state, dispatch] = useReducer(workoutsReducer, {
    workouts: [],
    isLoading: true,
    error: null,
  });

  return (
    <WorkoutContext.Provider value={{ ...state, dispatch }}>
      {children}
    </WorkoutContext.Provider>
  );
}
