import React, { useState } from "react";
import * as eva from "@eva-design/eva";
import { Provider } from "react-redux";
import { ApplicationProvider } from "@ui-kitten/components";
import { I18nextProvider } from "react-i18next";
import i18next from "./src/config/i18n/i18next";
import { AppNavigator } from "./src/navigations/AppNavigator";
import * as Font from "expo-font";
import { AppLoading } from "expo";
import { store } from "./src/store/store";
import createAuthRefreshInterceptor from "axios-auth-refresh";
import axios from "axios";
import { refreshTokenAuthLogic } from "./src/transport/interceptors/authInterceptors";

createAuthRefreshInterceptor(axios, refreshTokenAuthLogic);

const fetchFonts = () => {
  return Font.loadAsync({
    Muli: require("./assets/fonts/Muli.ttf"),
  });
};

export default () => {
  const [fontLoaded, setFontLoaded] = useState(false);

  if (!fontLoaded) {
    return (
      <AppLoading
        startAsync={fetchFonts}
        onFinish={() => {
          setFontLoaded(true);
        }}
      />
    );
  }
  return (
    <>
      <I18nextProvider i18n={i18next}>
        <Provider store={store}>
          <ApplicationProvider {...eva} theme={eva.light}>
            <AppNavigator />
          </ApplicationProvider>
        </Provider>
      </I18nextProvider>
    </>
  );
};
