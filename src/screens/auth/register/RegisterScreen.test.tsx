import { ApplicationProvider, IconRegistry } from "@ui-kitten/components";
import * as eva from "@eva-design/eva";
import renderer from "react-test-renderer";
import React from "react";
import { RegisterScreen } from "./RegisterScreen";
import { fireEvent, render } from "react-native-testing-library";
import {
  EMPTY_FIELD,
  TERMS_NEED_TO_BE_CHECKED,
  WRONG_EMAIL_ADDRESS,
} from "../../../services/validation/ValidationMessages";
import { I18nextProvider } from "react-i18next";
import i18next from "../../../config/i18n/i18next";
import { Provider } from "react-redux";
import { EvaIconsPack } from "@ui-kitten/eva-icons";
import thunk from "redux-thunk";
import configureMockStore from "redux-mock-store";

/**
 * TODO red checkbox on terms if not checked assertion
 * **/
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
          <RegisterScreen {...props} />
        </ApplicationProvider>
      </Provider>
    </I18nextProvider>
  );

  it("render correctly", () => {
    const tree = renderer.create(uut).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("move to login screen", () => {
    const { getByText } = render(uut);

    fireEvent.press(getByText("Zaloguj się!"));

    expect(props.navigation.navigate).toHaveBeenCalledWith("Login");
    expect(props.navigation.navigate).toHaveBeenCalledTimes(1);
  });

  describe("register ", () => {
    it("when all fields correct & terms checked", () => {
      const {
        getByPlaceholder,
        getAllByText,
        getByText,
        queryAllByText,
      } = render(uut);

      fireEvent.changeText(
        getByPlaceholder("Wpisz swoje imię i nazwisko"),
        "Piotr Nowak"
      );
      fireEvent.changeText(
        getByPlaceholder("Wpisz swój email"),
        "foo.bar@ligazo.com"
      );
      fireEvent.changeText(
        getByPlaceholder("Wpisz swoje hasło"),
        "supertajnehaslo@#@#xD"
      );
      fireEvent.press(getByText("Tworząc konto akceptujesz nasz regulamin"));

      fireEvent.press(getAllByText("Zarejestruj się")[1]);

      expect(queryAllByText(EMPTY_FIELD)).toHaveLength(0);
      expect(queryAllByText(WRONG_EMAIL_ADDRESS)).toHaveLength(0);
      expect(queryAllByText(TERMS_NEED_TO_BE_CHECKED)).toHaveLength(0);
      expect(props.navigation.navigate).toHaveBeenCalledWith("Login");
      expect(props.navigation.navigate).toHaveBeenCalledTimes(1);
    });
  });
  describe("show error labels ", () => {
    it("when nothing typed or checked", () => {
      const { getAllByText, queryAllByText } = render(uut);

      fireEvent.press(getAllByText("Zarejestruj się")[1]);

      expect(queryAllByText(EMPTY_FIELD)).toHaveLength(2);
      expect(queryAllByText(WRONG_EMAIL_ADDRESS)).toHaveLength(1);
      expect(queryAllByText(TERMS_NEED_TO_BE_CHECKED)).toHaveLength(1);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(0);
    });
    it("when only name and surname valid", () => {
      const { queryAllByText, getAllByText, getByPlaceholder } = render(uut);

      fireEvent.changeText(
        getByPlaceholder("Wpisz swoje imię i nazwisko"),
        "Piotr Nowak"
      );
      fireEvent.press(getAllByText("Zarejestruj się")[1]);

      expect(queryAllByText(EMPTY_FIELD)).toHaveLength(1);
      expect(queryAllByText(WRONG_EMAIL_ADDRESS)).toHaveLength(1);
      expect(queryAllByText(TERMS_NEED_TO_BE_CHECKED)).toHaveLength(1);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(0);
    });
    it("when only email valid", () => {
      const { getAllByText, getByPlaceholder, queryAllByText } = render(uut);
      fireEvent.changeText(
        getByPlaceholder("Wpisz swój email"),
        "foo.bar@ligazo.com"
      );

      fireEvent.press(getAllByText("Zarejestruj się")[1]);

      expect(queryAllByText(EMPTY_FIELD)).toHaveLength(2);
      expect(queryAllByText(WRONG_EMAIL_ADDRESS)).toHaveLength(0);
      expect(queryAllByText(TERMS_NEED_TO_BE_CHECKED)).toHaveLength(1);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(0);
    });
    it("when only terms checked", () => {
      const { getAllByText, getByText, queryAllByText } = render(uut);
      fireEvent.press(getByText("Tworząc konto akceptujesz nasz regulamin"));

      fireEvent.press(getAllByText("Zarejestruj się")[1]);

      expect(queryAllByText(EMPTY_FIELD)).toHaveLength(2);
      expect(queryAllByText(WRONG_EMAIL_ADDRESS)).toHaveLength(1);
      expect(queryAllByText(TERMS_NEED_TO_BE_CHECKED)).toHaveLength(0);
      expect(props.navigation.navigate).toHaveBeenCalledTimes(0);
    });
  });
});
