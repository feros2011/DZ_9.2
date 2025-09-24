import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos } from '../store/todos';
import { selectIsLoading } from '../store/selectors';
import TodoHeader from './TodoHeader';
import TodoForm from './TodoForm';
import TodoControls from './TodoControls';
import TodoStats from './TodoStats';
import TodoList from './TodoList';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const TodoApp = () => {
  const dispatch = useDispatch();
  const loading = useSelector(selectIsLoading);

  // Загрузка списка дел при монтировании компонента
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div className="todo-app">
      <TodoHeader />
      <TodoForm />
      <TodoControls />
      
      {loading && <LoadingSpinner />}
      <ErrorMessage />
      
      <TodoStats />
      <TodoList />
    </div>
  );
};

export default TodoApp;
