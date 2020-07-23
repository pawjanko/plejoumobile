import React from "react";
import { create } from "react-test-renderer";
import * as redux from "react-redux";
import { Provider } from "react-redux";
import { IconRegistry } from "@ui-kitten/components";
import { cleanup, fireEvent, render } from "react-native-testing-library";
import { createMatchesStore } from "../../store/reducers/matches";
import { EvaIconsPack } from "@ui-kitten/eva-icons";
import { MatchSearchScreen } from "./MatchSearchScreen";
import { MainNavigator } from "../../navigations/MainNavigator";
import { NavigationContainer } from "@react-navigation/native";
import { I18nextProvider } from "react-i18next";
import i18next from "../../config/i18n/i18next";

jest.mock("react-native/Libraries/Animated/src/NativeAnimatedHelper");
jest
  .spyOn(redux, "useSelector")
  .mockReturnValue(require("../../data/matches.json"));

describe("Should", () => {
  let store: any;
  let props: any;
  store = createMatchesStore();
  props = {
    navigation: {
      navigate: jest.fn(),
    },
  };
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

  it("have filled store with proper data", () => {
    const matches = store.getState().matches;
    expect(matches.length).toEqual(3);
    expect(matches).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 111,
          host: {
            id: 1,
            name: "participant 1",
          },
          spots: 15,
          level: "easy",
        }),
      ])
    );
    expect(matches[0].id).toEqual(111);
    expect(matches[1].id).toEqual(222);
    expect(matches[2].id).toEqual(333);
  });

  describe("be able to sort matches", () => {
    let component: any;
    beforeEach(() => {
      component = (
        <Provider store={store}>
          <MatchSearchScreen {...props} />
        </Provider>
      );
    });

    afterEach(cleanup);

    it("by distance", () => {
      const { getAllByText } = render(component);

      const sortingButton = getAllByText("Najbliższy");
      expect(sortingButton.length).toBe(1);

      fireEvent.press(sortingButton[0]);

      const sortedMatches = store.getState().matches;
      expect(sortedMatches[0].id).toEqual(111);
      expect(sortedMatches[1].id).toEqual(333);
      expect(sortedMatches[2].id).toEqual(222);
    });

    it("by participants", () => {
      const { getAllByText } = render(component);

      const sortingButton = getAllByText("Max graczy");
      expect(sortingButton.length).toBe(1);

      fireEvent.press(sortingButton[0]);

      const sortedMatches = store.getState().matches;
      expect(sortedMatches[0].id).toEqual(111);
      expect(sortedMatches[1].id).toEqual(222);
      expect(sortedMatches[2].id).toEqual(333);
    });

    it("by price", () => {
      const { getAllByText } = render(component);

      const sortingButton = getAllByText("Cena");
      expect(sortingButton.length).toBe(1);

      fireEvent.press(sortingButton[0]);

      const sortedMatches = store.getState().matches;
      expect(sortedMatches[0].id).toEqual(333);
      expect(sortedMatches[1].id).toEqual(222);
      expect(sortedMatches[2].id).toEqual(111);
    });

    it("by date", () => {
      const { getAllByText } = render(component);

      const sortingButton = getAllByText("Najnowsze");
      expect(sortingButton.length).toBe(1);

      fireEvent.press(sortingButton[0]);

      const sortedMatches = store.getState().matches;
      expect(sortedMatches[0].id).toEqual(111);
      expect(sortedMatches[1].id).toEqual(222);
      expect(sortedMatches[2].id).toEqual(333);
    });
  });

  it("navigate to Match screen", async () => {
    const component = (
      <Provider store={store}>
        <MatchSearchScreen {...props} />
      </Provider>
    );
    const { findAllByText, getByText } = render(component);

    const items = await findAllByText(/Poziom/i);
    expect(items.length).toBe(3);

    fireEvent.press(getByText(/easy/i));

    expect(props.navigation.navigate).toHaveBeenCalledWith("Match", {
      textToDisplay: "Jana Pawla 2, Breslau",
      title: "111",
    });
    expect(props.navigation.navigate).toHaveBeenCalledTimes(1);
  });

  it("be able to change value of location", () => {
    const component = (
      <Provider store={store}>
        <MatchSearchScreen {...props} />
      </Provider>
    );

    const { getByPlaceholder } = render(component);
    const input = getByPlaceholder("Enter location");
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
    const { findAllByText, findByText, getByText } = render(component);

    const items = await findAllByText(/Poziom/i);
    expect(items.length).toBe(3);

    fireEvent.press(getByText(/easy/i));

    const matchScreenBody = await findByText("Address Jana Pawla 2, Breslau");
    expect(matchScreenBody).toBeTruthy();
  });
});
