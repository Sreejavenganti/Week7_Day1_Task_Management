import { TaskProvider } from '../context/TaskContext';
import AddTask from '../components/AddTask';
import TaskList from '../components/TaskList';

export default function Home({ initialTasks }) {
  return (
    <TaskProvider initialTasks={initialTasks}>
      <h1>Task Manager</h1>
      <AddTask />
      <TaskList />
    </TaskProvider>
  );
}

export async function getServerSideProps() {
  // Simulate fetching from an API or DB
  const initialTasks = [
    { id: 1, text: 'Sample Task 1', completed: false },
    { id: 2, text: 'Sample Task 2', completed: true }
  ];

  return {
    props: { initialTasks }
  };
}
