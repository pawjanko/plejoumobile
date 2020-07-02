import React from "react";
import * as eva from "@eva-design/eva";
import { Provider } from "react-redux";
import { ApplicationProvider, IconRegistry } from "@ui-kitten/components";
import { AppNavigator } from "./src/navigations/AppNavigator";
import { EvaIconsPack } from "@ui-kitten/eva-icons";
import { combineReducers, createStore } from "redux";
import matchesReducer from "./src/store/reducers/matches";

const rootReducer = combineReducers({
  matches: matchesReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const store = createStore(rootReducer);

export default () => (
  <>
    <Provider store={store}>
      <IconRegistry icons={EvaIconsPack} />
      <ApplicationProvider {...eva} theme={eva.light}>
        <AppNavigator />
      </ApplicationProvider>
    </Provider>
  </>
);
