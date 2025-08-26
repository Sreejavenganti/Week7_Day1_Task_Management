import { useTaskContext } from '../context/TaskContext';

const useTasks = () => {
  const { state, dispatch } = useTaskContext();

  const addTask = (text) => dispatch({ type: 'ADD_TASK', payload: text });
  const removeTask = (id) => dispatch({ type: 'REMOVE_TASK', payload: id });
  const toggleTask = (id) => dispatch({ type: 'TOGGLE_TASK', payload: id });

  const totalTasks = state.length;
  const completedTasks = state.filter(t => t.completed).length;

  return { tasks: state, addTask, removeTask, toggleTask, totalTasks, completedTasks };
};

export default useTasks;
