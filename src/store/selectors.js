// Селекторы для todos
export const selectTodos = (state) => state.todos.items;
export const selectTodosCount = (state) => state.todos.items.length;
export const selectCompletedTodosCount = (state) => state.todos.items.filter(todo => todo.completed).length;
export const selectActiveTodosCount = (state) => state.todos.items.filter(todo => !todo.completed).length;

// Селекторы для loading
export const selectIsLoading = (state) => state.loading.isLoading;

// Селекторы для errors
export const selectError = (state) => state.errors.error;
export const selectHasError = (state) => !!state.errors.error;

// Селекторы для search
export const selectDebouncedSearch = (state) => state.search.debouncedSearch;
export const selectSortAlpha = (state) => state.search.sortAlpha;

// Селекторы для edit
export const selectEditId = (state) => state.edit.editId;
export const selectIsEditing = (state) => !!state.edit.editId;
export const selectIsEditingTodo = (id) => (state) => state.edit.editId === id;

// Комбинированные селекторы
export const selectFilteredAndSortedTodos = (state) => {
  const todos = selectTodos(state);
  const debouncedSearch = selectDebouncedSearch(state);
  const sortAlpha = selectSortAlpha(state);
  
  let filtered = todos.filter(todo => 
    todo.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  );
  
  if (sortAlpha) {
    filtered = filtered.sort((a, b) => 
      a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' })
    );
  }
  
  return filtered;
};

export const selectTodoById = (id) => (state) => 
  state.todos.items.find(todo => todo.id === id);

// Селекторы для статистики (каждый возвращает одно значение)
export const selectTodosTotal = (state) => selectTodos(state).length;
export const selectTodosCompleted = (state) => selectTodos(state).filter(todo => todo.completed).length;
export const selectTodosActive = (state) => selectTodos(state).filter(todo => !todo.completed).length;
export const selectTodosPercentCompleted = (state) => {
  const total = selectTodosTotal(state);
  const completed = selectTodosCompleted(state);
  return total > 0 ? Math.round((completed / total) * 100) : 0;
};
