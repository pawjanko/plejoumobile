import React from "react";
import * as eva from "@eva-design/eva";
import { ApplicationProvider } from "@ui-kitten/components";
import { HomeScreen } from "./src/components/home-screen/HomeScreen";

export default () => (
  <ApplicationProvider {...eva} theme={eva.light}>
    <HomeScreen buttonName="HOME" />
  </ApplicationProvider>
);
