import { applyMiddleware, combineReducers, compose, createStore } from 'redux';
import { thunk } from 'redux-thunk';
import { todosReducer, loadingReducer, errorsReducer } from './todos';
import { searchReducer, editReducer } from './ui';

const rootReducer = combineReducers({
  todos: todosReducer,
  loading: loadingReducer,
  errors: errorsReducer,
  search: searchReducer,
  edit: editReducer,
});

// Redux DevTools
const composeEnhancers = (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

export const store = createStore(rootReducer, composeEnhancers(applyMiddleware(thunk)));


