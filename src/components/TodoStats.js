import React from 'react';
import { useSelector } from 'react-redux';
import { 
  selectTodosTotal, 
  selectTodosCompleted, 
  selectTodosActive, 
  selectTodosPercentCompleted 
} from '../store/selectors';

const TodoStats = () => {
  const todosTotal = useSelector(selectTodosTotal);
  const todosCompleted = useSelector(selectTodosCompleted);
  const todosActive = useSelector(selectTodosActive);
  const todosPercentCompleted = useSelector(selectTodosPercentCompleted);

  return (
    <div className="todo-stats">
      <p>Всего задач: {todosTotal}</p>
      <p>Выполнено: {todosCompleted} ({todosPercentCompleted}%)</p>
      <p>Активных: {todosActive}</p>
    </div>
  );
};

export default TodoStats;
