import { applyMiddleware, combineReducers, createStore } from "redux";
import matchesReducer from "./reducers/matches";
import authReducer from "./reducers/auth";
import { composeWithDevTools } from "redux-devtools-extension";
import ReduxThunk from "redux-thunk";

const rootReducer = combineReducers({
  matches: matchesReducer,
  auth: authReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(ReduxThunk))
);
