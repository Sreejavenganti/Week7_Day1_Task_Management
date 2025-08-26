import React from 'react';

const TaskItem = ({ task, onToggle, onRemove }) => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      marginBottom: '10px',
      backgroundColor: task.completed ? '#e6ffe6' : '#fff'
    }}>
      <span style={{
        flex: 1,
        marginRight: '20px',
        textDecoration: task.completed ? 'line-through' : 'none',
        fontSize: '16px'
      }}>
        {task.text}
      </span>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => onToggle(task.id)}>
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button onClick={() => onRemove(task.id)} style={{ color: 'red' }}>
          Remove
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
