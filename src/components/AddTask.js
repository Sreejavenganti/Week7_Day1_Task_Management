import { useState } from 'react';
import useTasks from '../hooks/useTasks';

const AddTask = () => {
  const [text, setText] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTask(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="New task..."
        style={{ padding: '8px', fontSize: '14px', marginRight: '10px' }}
      />
      <button type="submit" disabled={!text.trim()}>
        Add
      </button>
    </form>
  );
};

export default AddTask;
