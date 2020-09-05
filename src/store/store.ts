import { applyMiddleware, combineReducers, createStore } from "redux";
import matchesReducer from "./reducers/matches/matches";
import authReducer from "./reducers/auth/auth";
import { composeWithDevTools } from "redux-devtools-extension";
import ReduxThunk from "redux-thunk";
import matchDetailsReducer from "./reducers/match-details/match-details";

const rootReducer = combineReducers({
  matches: matchesReducer,
  auth: authReducer,
  matchDetails: matchDetailsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(ReduxThunk))
);
