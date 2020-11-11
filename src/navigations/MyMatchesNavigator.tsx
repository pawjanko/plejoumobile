import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {StyleSheet} from "react-native";
import {MatchScreen} from "../screens/match/MatchScreen";
import {User} from "../model/user/User";
import {ParticipantsScreen} from "../screens/match/participants/ParticipantsScreen";
import {BackIcon} from "../../assets/icons/back/BackIcon";
import {MapScreen} from "../screens/match/map/MapScreen";
import {Coordinates} from "../model/user/Coordinates";
import {MyMatchesScreen} from "../screens/my-matches/MyMatchesScreen";

export type MyMatchesStackParamList = {
    MyMatches: undefined;
    Match: { id: string };
    Participants: { participants: User[] };
    Map: { coordinates: Coordinates; readonly: boolean };
};

const Stack = createStackNavigator<MyMatchesStackParamList>();

export const MyMatchesNavigator = () => {
    return (
        <Stack.Navigator initialRouteName={"MyMatches"}>
            <Stack.Screen
                name={"MyMatches"}
                component={MyMatchesScreen}
                options={{ headerShown: false }}
            />
            {/*TODO extract MatchNavigator used here and in MatchSearchNavigator*/}
            {/*TODO style of button has to be changed + Report button*/}
            <Stack.Screen
                name={"Match"}
                component={MatchScreen}
                options={{
                    title: "",
                    headerStyle: styles.transparentHeader,
                    headerBackImage: () => <BackIcon />,
                }}
            />
            {/*TODO style of button has to be changed + Report button*/}
            <Stack.Screen
                name={"Participants"}
                component={ParticipantsScreen}
                options={{
                    title: "",
                    headerStyle: styles.transparentHeader,
                    headerBackImage: () => <BackIcon />,
                }}
            />
            <Stack.Screen
                name={"Map"}
                component={MapScreen}
                options={{
                    title: "",
                    headerStyle: styles.transparentHeader,
                    headerBackImage: () => <BackIcon />,
                }}
            />
        </Stack.Navigator>
    );
};

const styles = StyleSheet.create({
    transparentHeader: {
        elevation: 0,
    },
});
