import React from "react";
import { MatchScreen, MatchScreenRouteProp, Props } from "./MatchScreen";
import { create } from "react-test-renderer";

describe("MatchScreen tests", () => {
  let props: Props;
  beforeEach(() => {
    let navigationParams: MatchScreenRouteProp;
    navigationParams = {
      params: { textToDisplay: "Text to display", title: "Match title" },
      name: "Match",
      key: "",
    };
    props = {
      route: navigationParams,
    };
  });

  it("Matches the snapshot", () => {
    const matchSearchScreen = create(<MatchScreen {...props} />).toJSON();
    expect(matchSearchScreen).toMatchSnapshot();
  });
});
