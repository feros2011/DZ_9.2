import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { saveTodoTitle } from '../store/todos';
import { cancelEdit } from '../store/ui';

const TodoEditForm = ({ todoId, initialText }) => {
  const dispatch = useDispatch();
  const [editText, setEditText] = useState(initialText);

  // Обновляем локальное состояние при изменении initialText
  useEffect(() => {
    setEditText(initialText);
  }, [initialText]);

  const handleSave = async () => {
    if (!editText.trim()) return;
    dispatch(saveTodoTitle(todoId, editText));
    dispatch(cancelEdit());
  };

  const handleCancel = () => {
    dispatch(cancelEdit());
  };

  return (
    <div className="todo-edit-form">
      <input
        type="text"
        value={editText}
        onChange={e => setEditText(e.target.value)}
        autoFocus
      />
      <button onClick={handleSave}>Сохранить</button>
      <button onClick={handleCancel}>Отмена</button>
    </div>
  );
};

export default TodoEditForm;
