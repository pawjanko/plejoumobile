import React from "react";
import * as eva from "@eva-design/eva";
import { Provider } from "react-redux";
import { ApplicationProvider, IconRegistry } from "@ui-kitten/components";
import { EvaIconsPack } from "@ui-kitten/eva-icons";
import { applyMiddleware, combineReducers, createStore } from "redux";
import matchesReducer from "./src/store/reducers/matches";
import { I18nextProvider } from "react-i18next";
import i18next from "./src/config/i18n/i18next";
import { AppNavigator } from "./src/navigations/AppNavigator";
import ReduxThunk from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";
import authReducer from "./src/store/reducers/auth";

const rootReducer = combineReducers({
  matches: matchesReducer,
  auth: authReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(ReduxThunk))
);

export default () => (
  <>
    <I18nextProvider i18n={i18next}>
      <Provider store={store}>
        <IconRegistry icons={EvaIconsPack} />
        <ApplicationProvider {...eva} theme={eva.light}>
          <AppNavigator />
        </ApplicationProvider>
      </Provider>
    </I18nextProvider>
  </>
);
