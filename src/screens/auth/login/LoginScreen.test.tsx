import renderer from "react-test-renderer";
import React from "react";
import * as eva from "@eva-design/eva";
import { ApplicationProvider, IconRegistry } from "@ui-kitten/components";
import { fireEvent, render } from "react-native-testing-library";
import { LoginScreen } from "./LoginScreen";
import { WRONG_EMAIL_PASSWORD } from "../../../services/validation/ValidationMessages";
import { I18nextProvider } from "react-i18next";
import i18next from "../../../config/i18n/i18next";
import { Provider } from "react-redux";
import { EvaIconsPack } from "@ui-kitten/eva-icons";
import thunk from "redux-thunk";
import configureMockStore from "redux-mock-store";

describe("Should ", () => {
  const middlewares = [thunk];
  const mockStore = configureMockStore(middlewares);
  const store = mockStore({
    tokens: {
      accessToken: null,
      refreshToken: null,
      lastUpdate: null,
      accessTokenExpiresIn: null,
      refreshTokenExpiresIn: null,
    },
  });
  let props: any = {
    navigation: {
      navigate: jest.fn(),
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  let uut = (
    <I18nextProvider i18n={i18next}>
      <Provider store={store}>
        <IconRegistry icons={EvaIconsPack} />
        <ApplicationProvider {...eva} theme={eva.light}>
          <LoginScreen {...props} />
        </ApplicationProvider>
      </Provider>
    </I18nextProvider>
  );

  it("render correctly", () => {
    const tree = renderer.create(uut).toJSON();
    expect(tree).toMatchSnapshot();
  });
  it("move to register screen", () => {
    const { getByText } = render(uut);

    fireEvent.press(getByText("Zarejestruj się!"));

    expect(props.navigation.navigate).toHaveBeenCalledWith("Register");
    expect(props.navigation.navigate).toHaveBeenCalledTimes(1);
  });

  describe("login ", () => {
    it("when email & password correct", async () => {
      const { getByPlaceholder, getAllByText, queryAllByText } = render(uut);
      fireEvent.changeText(getByPlaceholder("Wpisz swój email"), "Email");
      fireEvent.changeText(getByPlaceholder("Wpisz swoje hasło"), "Password");

      fireEvent.press(getAllByText("Zaloguj się")[1]);

      expect(queryAllByText(WRONG_EMAIL_PASSWORD)).toHaveLength(0);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(1);
    });
  });
  describe.skip("show login error label ", () => {
    // TODO skip - sth fucked up with isomorphic-fetch or sth
    it("when no email & no password provided", () => {
      const { getAllByText, queryAllByText } = render(uut);

      fireEvent.press(getAllByText("Zaloguj się")[1]);

      expect(queryAllByText(WRONG_EMAIL_PASSWORD)).toHaveLength(1);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(0);
    });
    it("when only email provided", () => {
      const { getAllByText, queryAllByText, getByPlaceholder } = render(uut);
      fireEvent.changeText(getByPlaceholder("Wpisz swój email"), "Email");

      fireEvent.press(getAllByText("Zaloguj się")[1]);

      expect(queryAllByText(WRONG_EMAIL_PASSWORD)).toHaveLength(1);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(0);
    });
    it("when only password provided", () => {
      const { getAllByText, queryAllByText, getByPlaceholder } = render(uut);
      fireEvent.changeText(getByPlaceholder("Wpisz swoje hasło"), "Password");

      fireEvent.press(getAllByText("Zaloguj się")[1]);

      expect(queryAllByText(WRONG_EMAIL_PASSWORD)).toHaveLength(1);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(0);
    });
    it("when wrong email & wrong password", () => {
      const { getAllByText, queryAllByText, getByPlaceholder } = render(uut);
      fireEvent.changeText(getByPlaceholder("Wpisz swój email"), "EmailWrong");
      fireEvent.changeText(
        getByPlaceholder("Wpisz swoje hasło"),
        "PasswordWrong"
      );

      fireEvent.press(getAllByText("Zaloguj się")[1]);

      expect(queryAllByText(WRONG_EMAIL_PASSWORD)).toHaveLength(1);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(0);
    });
  });
});
