import { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [list, setList] = useState([]);

  const addTask = () => {
    if (task.trim() === '') return;
    setList([...list, { id: Date.now(), text: task }]);
    setTask('');
  };

  const deleteTask = (id) => {
    setList(list.filter(item => item.id !== id));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="name">To-Do List</h1>

        <input
          type="text"
          id="in"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="btn" onClick={addTask}>Add</button>

        <ul>
          {list.map(item => (
            <li key={item.id}>
              {item.text}
              <button
                style={{ marginLeft: '10px' }}
                onClick={() => deleteTask(item.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

      </header>
    </div>
  );
}

export default App;