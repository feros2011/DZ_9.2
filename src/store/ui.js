// Action types для поиска
export const SEARCH_SET_DEBOUNCED = 'search/setDebounced';
export const SEARCH_TOGGLE_SORT = 'search/toggleSort';

// Action types для редактирования
export const EDIT_START = 'edit/start';
export const EDIT_CANCEL = 'edit/cancel';

// Начальное состояние для поиска
const searchInitialState = {
  debouncedSearch: '',
  sortAlpha: false,
};

// Начальное состояние для редактирования
const editInitialState = {
  editId: null,
};

// Редьюсер для поиска
export function searchReducer(state = searchInitialState, action) {
  switch (action.type) {
    case SEARCH_SET_DEBOUNCED:
      return { ...state, debouncedSearch: action.payload };
    case SEARCH_TOGGLE_SORT:
      return { ...state, sortAlpha: !state.sortAlpha };
    default:
      return state;
  }
}

// Редьюсер для редактирования
export function editReducer(state = editInitialState, action) {
  switch (action.type) {
    case EDIT_START:
      return { ...state, editId: action.payload.id };
    case EDIT_CANCEL:
      return { ...state, editId: null };
    default:
      return state;
  }
}

// Action creators для поиска
export const setDebouncedSearch = (value) => ({ type: SEARCH_SET_DEBOUNCED, payload: value });
export const toggleSortAlpha = () => ({ type: SEARCH_TOGGLE_SORT });

// Action creators для редактирования
export const setEditStart = (id) => ({ type: EDIT_START, payload: { id } });
export const cancelEdit = () => ({ type: EDIT_CANCEL });


