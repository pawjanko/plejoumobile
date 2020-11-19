import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { translate } from "../services/translation/Translate";
import { FinishedMatchesTab } from "../screens/my-matches/finished-matches/FinishedMatchesTab";
import { ActiveMatchesTab } from "../screens/my-matches/active-matches/ActiveMatchesTab";
import { BACKGROUND, BLUE, WHITE } from "../constants/colors";

export type MatchScreenTopTabProps = {
  ActiveMatches: undefined;
  FinishedMatches: undefined;
};

const Tab = createMaterialTopTabNavigator<MatchScreenTopTabProps>();

//TODO to make it look exact like on design, we will have to make our own component of tab navigator
export const MyMatchesTopTabNavigator = () => {
  const active = translate("translation:myMatches:active");
  const finished = translate("translation:myMatches:finished");

  return (
    <Tab.Navigator
      tabBarOptions={{
        activeTintColor: "#3C425F",
        inactiveTintColor: "#8A93B0",
        tabStyle: {
          width: 130,
          alignItems: "center",
        },
        indicatorStyle: {
          backgroundColor: BLUE,
          width: 130,
        },
        labelStyle: {
          textTransform: "none",
          fontFamily: "bold700",
          fontStyle: "normal",
          fontSize: 16,
          lineHeight: 20,
        },
        style: {
          elevation: 0,
          backgroundColor: BACKGROUND,
        },
      }}
      style={{
        flex: 1,
        backgroundColor: WHITE,
        justifyContent: "flex-start",
      }}
    >
      <Tab.Screen
        name="ActiveMatches"
        options={{
          tabBarLabel: active,
        }}
        component={ActiveMatchesTab}
      />
      <Tab.Screen
        name="FinishedMatches"
        options={{
          tabBarLabel: finished,
        }}
        component={FinishedMatchesTab}
      />
    </Tab.Navigator>
  );
};
