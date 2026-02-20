const { useState, useEffect } = React;
const STORAGE_KEY = 'react-dashboard-todos';

function App(){
  const [todos, setTodos] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
  });
  const [text, setText] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const v = text.trim();
    if (!v) return;
    setTodos(prev => [{ id: Date.now(), text: v, done: false }, ...prev]);
    setText('');
  };

  const toggle = id => setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = id => setTodos(prev => prev.filter(t => t.id !== id));

  return (
    <div className="app">
      <div className="header">
        <h1>Todo Dashboard</h1>
        <div className="small">{todos.filter(t=>t.done).length}/{todos.length} done</div>
      </div>

      <div className="controls">
        <input
          type="text"
          placeholder="Enter todo description..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') addTodo(); }}
        />
        <button className="btn" onClick={addTodo}>Add</button>
      </div>

      <div className="list">
        {todos.length === 0 && <div className="empty">No todos yet.</div>}
        {todos.map(todo => (
          <div key={todo.id} className="item">
            <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} />
            <div className={`text ${todo.done ? 'done' : ''}`}>{todo.text}</div>
            <button className="del" onClick={() => remove(todo.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
