'use client';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectAuth, logout } from '../../store/features/authSlice';
import { addTodo, fetchTodos, removeTodo, toggleTodo, selectTodos } from '../../store/features/todosSlice';
import { apiAuth } from '../../lib/api';

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector(selectAuth);
  const todosState = useAppSelector(selectTodos);
  const [title, setTitle] = useState('');
  const [goal, setGoal] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSug, setLoadingSug] = useState(false);

  useEffect(() => {
    if (auth.token) dispatch(fetchTodos());
  }, [auth.token, dispatch]);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await dispatch(addTodo(title));
    setTitle('');
  };

  const gen = async () => {
    if (!goal.trim()) return;
    setLoadingSug(true);
    try {
      const res = await apiAuth('/suggestions', { method: 'POST', body: { input: goal } });
      setSuggestions(res.suggestions || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingSug(false);
    }
  };

  if (!auth.token) return <p>Please login.</p>;

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Todo List</h2>
        <button onClick={() => dispatch(logout())}>Logout</button>
      </div>

      <form onSubmit={add} style={{ display: 'grid', gap: 8 }}>
        <input placeholder="Add todo..." value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      <div style={{ borderTop: '1px solid #ccc', paddingTop: 8 }}>
        <h3>Generate task suggestion</h3>
        <div style={{ display: 'flex', gap: 8 }}>
          <input placeholder="e.g., learn programming" value={goal} onChange={(e) => setGoal(e.target.value)} style={{ flex: 1 }} />
          <button onClick={gen} disabled={loadingSug}>
            {loadingSug ? 'Generating...' : 'Generate'}
          </button>
        </div>
        <div style={{ display: 'grid', gap: 6, marginTop: 8 }}>
          {suggestions.map((s, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span>{s}</span>
              <button onClick={() => dispatch(addTodo(s))}>Add to list</button>
            </div>
          ))}
        </div>
      </div>

      <ul style={{ display: 'grid', gap: 8, listStyle: 'none', padding: 0 }}>
        {todosState.items.map((t) => (
          <li key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" checked={t.completed} onChange={() => dispatch(toggleTodo(t))} />
            <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.title}</span>
            <button onClick={() => dispatch(removeTodo(t.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
