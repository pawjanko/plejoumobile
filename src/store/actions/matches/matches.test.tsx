import configureMockStore from "redux-mock-store";
import thunk from "redux-thunk";
import fetchMock from "fetch-mock";
import {
  STORE_MATCHES,
  FETCH_MATCHES,
  FETCH_MATCHES_FAILED,
  SORT_MATCHES,
} from "../../types/matches/matches";
import { fetchMatches, sortMatches } from "./matches";
import { SortingOption } from "../../../model/match/SortingOption";

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe("async fetch matches", () => {
  afterEach(() => {
    fetchMock.restore();
  });

  // TODO skip - sth fucked up with isomorphic-fetch or sth
  it.skip("creates FETCH_MATCHES when fetching works", () => {
    const matchesResponse = [
      {
        id: 111,
        level: "easy",
      },
      {
        id: 222,
        level: "hard",
      },
    ];
    fetchMock.getOnce("http://localhost:8080/v1/matches", matchesResponse);

    const expectedActions = [
      { type: FETCH_MATCHES },
      { type: STORE_MATCHES, matches: matchesResponse },
    ];
    const store = mockStore({ matches: [] });

    // @ts-ignore //TODO @ts-ignore added because we haven't yet described thunk actions what creates typing mismatch
    return store.dispatch(fetchMatches()).then(() => {
      expect(store.getActions()).toEqual(expectedActions);
    });
  });

  it("dispatch FETCH_PRODUCTS_FALLBACK when error appears", () => {
    fetchMock.getOnce("http://localhost/v1/matches", { throws: new Error() });

    const expectedActions = [
      { type: FETCH_MATCHES },
      { type: FETCH_MATCHES_FAILED },
    ];
    const store = mockStore({ matches: [] });

    // @ts-ignore //TODO @ts-ignore added because we haven't yet described thunk actions what creates typing mismatch
    return store.dispatch(fetchMatches()).then(() => {
      expect(store.getActions()).toEqual(expectedActions);
    });
  });

  it("dispatch FETCH_PRODUCTS_FALLBACK when server returns 500 error", () => {
    fetchMock.getOnce("http://localhost/v1/matches", { body: {}, status: 500 });

    const expectedActions = [
      { type: FETCH_MATCHES },
      { type: FETCH_MATCHES_FAILED },
    ];
    const store = mockStore({ matches: [] });

    // @ts-ignore //TODO @ts-ignore added because we haven't yet described thunk actions what creates typing mismatch
    return store.dispatch(fetchMatches()).then(() => {
      expect(store.getActions()).toEqual(expectedActions);
    });
  });

  it("should dispatch sort matches with proper SortingOption", () => {
    const expectedActions = {
      type: SORT_MATCHES,
      sortingOption: SortingOption.DISTANCE,
    };

    expect(sortMatches(SortingOption.DISTANCE)).toEqual(expectedActions);
    expect(sortMatches(SortingOption.PARTICIPANTS)).not.toEqual(
      expectedActions
    );
  });
});
