import { createContext, useContext, useReducer } from 'react';

const TaskContext = createContext();

const initialState = [];

function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case 'REMOVE_TASK':
      return state.filter(task => task.id !== action.payload);
    case 'TOGGLE_TASK':
      return state.map(task => task.id === action.payload ? { ...task, completed: !task.completed } : task);
    case 'SET_TASKS':
      return action.payload;
    default:
      return state;
  }
}

export const TaskProvider = ({ children, initialTasks = [] }) => {
  const [state, dispatch] = useReducer(taskReducer, initialTasks);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => useContext(TaskContext);
