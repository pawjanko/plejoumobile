import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { MatchStackParamList } from "../../navigations/MainNavigator";
import { RouteProp } from "@react-navigation/native";

export type MatchScreenRouteProp = RouteProp<MatchStackParamList, "Match">;

export type Props = {
  route: MatchScreenRouteProp;
};

export const MatchScreen = ({ route }: Props) => {
  return (
    <View style={styles.container}>
      <Text>Address {route.params.textToDisplay}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
