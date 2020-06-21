import renderer from "react-test-renderer";
import React from "react";
import * as eva from "@eva-design/eva";
import { ApplicationProvider } from "@ui-kitten/components";
import { HomeScreen } from "./HomeScreen";

describe("HomeScreen tests", () => {
  let uut = (
    <ApplicationProvider {...eva} theme={eva.light}>
      <HomeScreen buttonName="HOME" />
    </ApplicationProvider>
  );
  it("Should have 1 child", () => {
    const tree = renderer.create(uut).toJSON();
    expect(tree?.children?.length).toBe(1);
  });

  it("Should render correctly", () => {
    const tree = renderer.create(uut).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
