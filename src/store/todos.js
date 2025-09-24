

// Action types для todos (данные)
export const TODOS_SET = 'todos/set';
export const TODOS_ADD = 'todos/add';
export const TODOS_DELETE = 'todos/delete';
export const TODOS_UPDATE = 'todos/update';

// Action types для loading
export const LOADING_START = 'loading/start';
export const LOADING_END = 'loading/end';

// Action types для errors
export const ERROR_SET = 'error/set';
export const ERROR_CLEAR = 'error/clear';

// Начальное состояние для todos (только данные)
const todosInitialState = {
  items: [],
};

// Начальное состояние для loading
const loadingInitialState = {
  isLoading: false,
};

// Начальное состояние для errors
const errorsInitialState = {
  error: null,
};

// Редьюсер для данных задач
export function todosReducer(state = todosInitialState, action) {
  switch (action.type) {
    case TODOS_SET:
      return { ...state, items: action.payload };
    case TODOS_ADD:
      return { ...state, items: [...state.items, action.payload] };
    case TODOS_DELETE:
      return { 
        ...state, 
        items: state.items.filter(todo => todo.id !== action.payload) 
      };
    case TODOS_UPDATE:
      return {
        ...state,
        items: state.items.map(todo => 
          todo.id === action.payload.id 
            ? { ...todo, ...action.payload.changes }
            : todo
        )
      };
    default:
      return state;
  }
}

// Редьюсер для состояния загрузки
export function loadingReducer(state = loadingInitialState, action) {
  switch (action.type) {
    case LOADING_START:
      return { ...state, isLoading: true };
    case LOADING_END:
      return { ...state, isLoading: false };
    default:
      return state;
  }
}

// Редьюсер для ошибок
export function errorsReducer(state = errorsInitialState, action) {
  switch (action.type) {
    case ERROR_SET:
      return { ...state, error: action.payload };
    case ERROR_CLEAR:
      return { ...state, error: null };
    default:
      return state;
  }
}

// Thunks (REST через json-server)
const API_URL = 'http://localhost:3002/todos';

export const fetchTodos = () => async (dispatch) => {
  dispatch({ type: LOADING_START });
  dispatch({ type: ERROR_CLEAR });
  
  try {
    console.log('Отправляем запрос к:', API_URL);
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Получен ответ:', data);
    dispatch({ type: TODOS_SET, payload: data });
  } catch (e) {
    console.error('Ошибка при загрузке данных:', e.message);
    dispatch({ type: ERROR_SET, payload: `Ошибка загрузки данных: ${e.message}` });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const addTodo = (title) => async (dispatch) => {
  if (!title.trim()) return;
  
  dispatch({ type: LOADING_START });
  dispatch({ type: ERROR_CLEAR });
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, completed: false }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const newTodo = await response.json();
    dispatch({ type: TODOS_ADD, payload: newTodo });
  } catch (e) {
    dispatch({ type: ERROR_SET, payload: `Ошибка добавления: ${e.message}` });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const deleteTodo = (id) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  dispatch({ type: ERROR_CLEAR });
  
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    dispatch({ type: TODOS_DELETE, payload: id });
  } catch (e) {
    dispatch({ type: ERROR_SET, payload: `Ошибка удаления: ${e.message}` });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const saveTodoTitle = (id, title) => async (dispatch) => {
  if (!title.trim()) return;
  
  dispatch({ type: LOADING_START });
  dispatch({ type: ERROR_CLEAR });
  
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    dispatch({ type: TODOS_UPDATE, payload: { id, changes: { title } } });
  } catch (e) {
    dispatch({ type: ERROR_SET, payload: `Ошибка редактирования: ${e.message}` });
  } finally {
    dispatch({ type: LOADING_END });
  }
};


