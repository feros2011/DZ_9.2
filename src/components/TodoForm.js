import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../store/todos';

const TodoForm = () => {
  const dispatch = useDispatch();
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    dispatch(addTodo(newTodo));
    setNewTodo('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Новое дело..."
        value={newTodo}
        onChange={e => setNewTodo(e.target.value)}
      />
      <button type="submit">Добавить</button>
    </form>
  );
};

export default TodoForm;
