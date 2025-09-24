import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteTodo } from '../store/todos';
import { setEditStart } from '../store/ui';
import { selectEditId } from '../store/selectors';
import TodoEditForm from './TodoEditForm';

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();
  const editId = useSelector(selectEditId);
  const isEditing = editId === todo.id;

  const handleDelete = async () => {
    dispatch(deleteTodo(todo.id));
  };

  const handleEditStart = () => {
    dispatch(setEditStart(todo.id));
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <TodoEditForm todoId={todo.id} initialText={todo.title} />
      ) : (
        <div className="todo-content">
          <span className="todo-title">{todo.title}</span>
          <div className="todo-actions">
            <button onClick={handleEditStart}>Редактировать</button>
            <button onClick={handleDelete}>Удалить</button>
          </div>
        </div>
      )}
    </li>
  );
};

export default TodoItem;
