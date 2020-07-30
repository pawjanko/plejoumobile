import React from "react";
import { create } from "react-test-renderer";
import * as redux from "react-redux";
import { Provider } from "react-redux";
import { IconRegistry } from "@ui-kitten/components";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { EvaIconsPack } from "@ui-kitten/eva-icons";
import { MatchSearchScreen } from "./MatchSearchScreen";
import { MainNavigator } from "../../navigations/MainNavigator";
import { NavigationContainer } from "@react-navigation/native";
import { I18nextProvider } from "react-i18next";
import i18next from "../../config/i18n/i18next";
import { Match } from "../../model/match/Match";
import * as matchesActions from "../../store/actions/matches";
import thunk from "redux-thunk";
import configureMockStore from "redux-mock-store";

jest.mock("react-native/Libraries/Animated/src/NativeAnimatedHelper");

describe("Should", () => {
  const middlewares = [thunk];
  const mockStore = configureMockStore(middlewares);
  const store = mockStore({ matches: [] });
  const matches: Match[] = require("../../data/matches.json");
  const defaultReturnedState = {
    matches: matches,
    error: false,
  };
  let mockFetchMatches: any;
  let mockSortMatches: any;
  let props: any;
  let useSelectorSpy: any;
  props = {
    navigation: {
      navigate: jest.fn(),
    },
  };
  beforeEach(() => {
    mockFetchMatches = jest.fn();
    mockSortMatches = jest.fn();
    useSelectorSpy = jest
      .spyOn(redux, "useSelector")
      .mockReturnValue(defaultReturnedState);
    jest
      .spyOn(matchesActions, "fetchMatches")
      .mockReturnValue(mockFetchMatches);
    jest.spyOn(matchesActions, "sortMatches").mockReturnValue(mockSortMatches);
  });
  afterEach(cleanup);

  it("match snapshot", () => {
    const component = create(
      <I18nextProvider i18n={i18next}>
        <Provider store={store}>
          <IconRegistry icons={EvaIconsPack} />
          <MatchSearchScreen {...props} />
        </Provider>
      </I18nextProvider>
    );
    expect(component.toJSON()).toMatchSnapshot();
  });

  describe("dispatch", () => {
    let component: any;
    beforeEach(() => {
      component = (
        <Provider store={store}>
          <MatchSearchScreen {...props} />
        </Provider>
      );
    });

    afterEach(cleanup);

    it("fetchMatches", async () => {
      let renderAPI = await waitFor(() => render(component));
      const { findAllByText } = renderAPI;

      //first test in "describe" package which is responsible for first component render displays 2 actions
      expect(mockFetchMatches.mock.calls.length).toBe(2);
      const items = await findAllByText(/Poziom/i);
      expect(items.length).toBe(3);

      expect(mockSortMatches.mock.calls.length).toBe(0);
    });

    it("fetchMatches and sortMatches by distance", async () => {
      let renderAPI = await waitFor(() => render(component));
      const { getAllByText } = renderAPI;

      expect(mockFetchMatches.mock.calls.length).toBe(1);

      const sortingButton = getAllByText("Najbliższy");
      expect(sortingButton.length).toBe(1);
      fireEvent.press(sortingButton[0]);

      expect(mockSortMatches.mock.calls.length).toBe(1);
    });

    it("fetchMatches and sortMatches by participants", async () => {
      let renderAPI = await waitFor(() => render(component));
      const { getAllByText } = renderAPI;

      expect(mockFetchMatches.mock.calls.length).toBe(1);

      const sortingButton = getAllByText("Max graczy");
      expect(sortingButton.length).toBe(1);
      fireEvent.press(sortingButton[0]);

      expect(mockSortMatches.mock.calls.length).toBe(1);
    });

    it("fetchMatches and sortMatches by price", async () => {
      let renderAPI = await waitFor(() => render(component));
      const { getAllByText } = renderAPI;

      expect(mockFetchMatches.mock.calls.length).toBe(1);

      const sortingButton = getAllByText("Cena");
      expect(sortingButton.length).toBe(1);
      fireEvent.press(sortingButton[0]);

      expect(mockSortMatches.mock.calls.length).toBe(1);
    });

    it("fetchMatches and sortMatches by date", async () => {
      let renderAPI = await waitFor(() => render(component));
      const { getAllByText } = renderAPI;

      expect(mockFetchMatches.mock.calls.length).toBe(1);

      const sortingButton = getAllByText("Najnowsze");
      expect(sortingButton.length).toBe(1);
      fireEvent.press(sortingButton[0]);

      expect(mockSortMatches.mock.calls.length).toBe(1);
    });
  });

  it("not render any matches, when there is an error is set to true we are not rendering MatchCards", async () => {
    const explicitState = {
      matches: [],
      error: true,
    };
    useSelectorSpy.mockReturnValue(explicitState);
    const component = (
      <Provider store={store}>
        <MatchSearchScreen {...props} />
      </Provider>
    );

    let renderAPI = await waitFor(() => render(component));
    const { getByText } = renderAPI;

    const buttonTitle = getByText("Odśwież");
    expect(buttonTitle).toBeTruthy();
    const errorText = getByText("Wystąpił błąd");
    expect(errorText).toBeTruthy();
  });

  it("not render any matches, when lack of them and loading flag is set to false", async () => {
    console.log("start test");
    const explicitState = {
      matches: [],
      error: false,
    };
    useSelectorSpy.mockReturnValue(explicitState);
    const component = (
      <Provider store={store}>
        <MatchSearchScreen {...props} />
      </Provider>
    );

    let renderAPI = await waitFor(() => render(component));
    const { getByText } = renderAPI;

    const textItem = getByText("Brak aktywnych wydarzeń");
    expect(textItem).toBeTruthy();
  });

  it("not render any matches, when component is loading them", () => {
    const explicitState = {
      matches: [],
      error: false,
    };
    useSelectorSpy.mockReturnValue(explicitState);
    const component = (
      <Provider store={store}>
        <MatchSearchScreen {...props} />
      </Provider>
    );
    //IT PRODUCES WARNING. We are not waiting for its render, because it renders when dynamic state value of isLoading
    // is set to true, and ActivityIndicator is displayed. Currently I don't know how to mock properly dynamic value
    // of useState.
    const { getByTestId } = render(component);

    const textItem = getByTestId("activityIndicator");
    expect(textItem).toBeTruthy();
  });

  it("navigate to Match screen", async () => {
    const component = (
      <Provider store={store}>
        <MatchSearchScreen {...props} />
      </Provider>
    );

    let renderAPI = await waitFor(() => render(component));
    const { findAllByText, getByText } = renderAPI;

    const items = await findAllByText(/Poziom/i);
    expect(items.length).toBe(3);

    fireEvent.press(getByText(/easy/i));

    expect(props.navigation.navigate).toHaveBeenCalledWith("Match", {
      textToDisplay: "Jana Pawla 2, Breslau",
      title: "111",
    });
    expect(props.navigation.navigate).toHaveBeenCalledTimes(1);
  });

  it("be able to change value of location", async () => {
    const component = (
      <Provider store={store}>
        <MatchSearchScreen {...props} />
      </Provider>
    );

    let renderAPI = await waitFor(() => render(component));
    const { getByPlaceholder } = renderAPI;
    const input = getByPlaceholder("Wprowadź adres");
    expect(input).toBeTruthy();
    expect(input.props.value).toEqual("Klecinska");
    fireEvent.changeText(input, "Powstancow");
    expect(input.props.value).toEqual("Powstancow");
  });

  it("navigate to Match screen after pressing one of the MatchCard components", async () => {
    // TODO maybe this test should be in navigator's test
    const component = (
      <Provider store={store}>
        <NavigationContainer>
          <MainNavigator />
        </NavigationContainer>
      </Provider>
    );

    let renderAPI = await waitFor(() => render(component));
    const { findAllByText, findByText, getByText } = renderAPI;

    const items = await findAllByText(/Poziom/i);
    expect(items.length).toBe(3);

    fireEvent.press(getByText(/easy/i));

    const matchScreenBody = await findByText("Address Jana Pawla 2, Breslau");
    expect(matchScreenBody).toBeTruthy();
  });
});
