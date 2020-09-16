import React from "react";
import { DiscussionsTab } from "../screens/match/discussions/DiscussionsTab";
import { ActivityEntriesTab } from "../screens/match/activity-entries/ActivityEntriesTab";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { ActivityEntry } from "../model/match-details/ActivityEntry";
import { Discussion } from "../model/match-details/Discussion";
import { User } from "../model/user/User";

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

//TODO top tab styling!
export const MatchScreenTopTabNavigator = (props: Props) => {
  return (
    <Tab.Navigator
      tabBarOptions={{
        activeTintColor: "#3C425F",
        inactiveTintColor: "#8A93B0",
        tabStyle: {},
        indicatorStyle: {
          // width: 81,
        },
        labelStyle: {
          textTransform: "none",
          fontFamily: "Muli",
          fontStyle: "normal",
          fontSize: 16,
          lineHeight: 20,
        },
      }}
      style={{}}
    >
      <Tab.Screen
        name="Information"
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
        component={DiscussionsTab}
        initialParams={{ discussions: props.discussions }}
      />
    </Tab.Navigator>
  );
};
