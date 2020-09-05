import React from "react";
import * as eva from "@eva-design/eva";
import { Provider } from "react-redux";
import { ApplicationProvider, IconRegistry } from "@ui-kitten/components";
import { EvaIconsPack } from "@ui-kitten/eva-icons";
import { I18nextProvider } from "react-i18next";
import i18next from "./src/config/i18n/i18next";
import { AppNavigator } from "./src/navigations/AppNavigator";
import { store } from "./src/store/store";
import createAuthRefreshInterceptor from "axios-auth-refresh";
import axios from "axios";
import { refreshTokenAuthLogic } from "./src/transport/authInterceptors";

createAuthRefreshInterceptor(axios, refreshTokenAuthLogic);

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
