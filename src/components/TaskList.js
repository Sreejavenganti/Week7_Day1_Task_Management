import useTasks from '../hooks/useTasks';
import TaskItem from './TaskItem';

const TaskList = () => {
  const { tasks, toggleTask, removeTask, totalTasks, completedTasks } = useTasks();

  return (
    <div>
      <h3>Total: {totalTasks} | Completed: {completedTasks}</h3>
      {tasks.length === 0 ? (
        <p>No tasks yet. Add a new one!</p>
      ) : (
        tasks.map(task => (
          <TaskItem key={task.id} task={task} onToggle={toggleTask} onRemove={removeTask} />
        ))
      )}
    </div>
  );
};

export default TaskList;
