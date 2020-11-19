import React from "react";
import { DiscussionsTab } from "../screens/match/discussions/DiscussionsTab";
import { ActivityEntriesTab } from "../screens/match/activity-entries/ActivityEntriesTab";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { ActivityEntry } from "../model/match-details/ActivityEntry";
import { Discussion } from "../model/match-details/Discussion";
import { User } from "../model/user/User";
import { translate } from "../services/translation/Translate";
import { BLUE, WHITE } from "../constants/colors";

export type MatchScreenTopTabProps = {
  Information: {
    hostName: string;
    description: string;
    takenSpots: string;
    activityEntries: ActivityEntry[];
    participants: User[];
  };
  Discussions: {
    discussions: Discussion[];
  };
};

const Tab = createMaterialTopTabNavigator<MatchScreenTopTabProps>();

type Props = {
  hostName: string;
  description: string;
  takenSpots: string;
  activityEntries: ActivityEntry[];
  discussions: Discussion[];

  participants: User[];
};

//TODO to make it look exact like on design, we will have to make our own component of tab navigator
export const MatchScreenTopTabNavigator = (props: Props) => {
  const information = translate("translation:matchDetails:information");
  const discussion = translate("translation:matchDetails:discussion");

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
          backgroundColor: WHITE,
        },
      }}
    >
      <Tab.Screen
        name="Information"
        options={{
          tabBarLabel: information,
        }}
        component={ActivityEntriesTab}
        initialParams={{
          hostName: props.hostName,
          description: props.description,
          takenSpots: props.takenSpots,
          activityEntries: props.activityEntries,
          participants: props.participants,
        }}
      />
      <Tab.Screen
        name="Discussions"
        options={{
          tabBarLabel: discussion,
        }}
        component={DiscussionsTab}
        initialParams={{ discussions: props.discussions }}
      />
    </Tab.Navigator>
  );
};
