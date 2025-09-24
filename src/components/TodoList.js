import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredAndSortedTodos } from '../store/selectors';
import TodoItem from './TodoItem';

const TodoList = () => {
  const todos = useSelector(selectFilteredAndSortedTodos);

  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <p>Нет задач для отображения</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;
