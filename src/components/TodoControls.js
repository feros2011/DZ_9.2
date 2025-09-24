import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setDebouncedSearch, toggleSortAlpha } from '../store/ui';
import { selectSortAlpha } from '../store/selectors';

const TodoControls = () => {
  const dispatch = useDispatch();
  const sortAlpha = useSelector(selectSortAlpha);
  const [search, setSearch] = useState('');
  const debounceTimeout = useRef(null);

  // Debounce для поиска
  useEffect(() => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(() => {
      dispatch(setDebouncedSearch(search));
    }, 400);
    return () => clearTimeout(debounceTimeout.current);
  }, [dispatch, search]);

  return (
    <div className="todo-controls">
      <input
        type="text"
        placeholder="Поиск..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <button onClick={() => dispatch(toggleSortAlpha())}>
        {sortAlpha ? 'Обычный порядок' : 'Сортировать А-Я'}
      </button>
    </div>
  );
};

export default TodoControls;
