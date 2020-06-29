import renderer from "react-test-renderer";
import React from "react";
import * as eva from "@eva-design/eva";
import { ApplicationProvider } from "@ui-kitten/components";
import { LoginScreen } from "./LoginScreen";

const createTestProps = (props: Object) => ({
  navigation: {
    navigate: jest.fn(),
  },
  ...props,
});

describe("LoginScreen tests", () => {
  let props: any;
  beforeEach(() => {
    props = createTestProps({});
  });
  let uut = (
    <ApplicationProvider {...eva} theme={eva.light}>
      <LoginScreen {...props} />
    </ApplicationProvider>
  );
  it("Should render correctly", () => {
    const tree = renderer.create(uut).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
