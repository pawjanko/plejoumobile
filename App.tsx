import React, { useState } from "react";
import { Provider } from "react-redux";
import { I18nextProvider } from "react-i18next";
import i18next from "./src/config/i18n/i18next";
import { AppNavigator } from "./src/navigations/AppNavigator";
import * as Font from "expo-font";
import { AppLoading } from "expo";
import { store } from "./src/store/store";
import createAuthRefreshInterceptor from "axios-auth-refresh";
import axios from "axios";
import { refreshTokenAuthLogic } from "./src/transport/interceptors/authInterceptors";
import { NavigationContainer } from "@react-navigation/native";

createAuthRefreshInterceptor(axios, refreshTokenAuthLogic);

const fetchFonts = () => {
  return Font.loadAsync({
    regular400: require("./assets/fonts/Mulish-Regular-400.ttf"),
    semiBold600: require("./assets/fonts/Mulish-SemiBold-600.ttf"),
    bold700: require("./assets/fonts/Mulish-Bold-700.ttf"),
    extraBold800: require("./assets/fonts/Mulish-ExtraBold-800.ttf"),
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
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </Provider>
      </I18nextProvider>
    </>
  );
};
