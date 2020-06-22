import React from "react";
import * as eva from "@eva-design/eva";
import { ApplicationProvider } from "@ui-kitten/components";
import { MainNavigator } from "./src/navigations/MainNavigator";

export default () => (
  <ApplicationProvider {...eva} theme={eva.light}>
    <MainNavigator />
  </ApplicationProvider>
);
