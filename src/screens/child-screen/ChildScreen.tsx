import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { StackParamList } from "../../navigations/HomeNavigator";
import { RouteProp } from "@react-navigation/native";

type ProfileScreenRouteProp = RouteProp<StackParamList, "Child">;

type Props = {
  route: ProfileScreenRouteProp;
};

export const ChildScreen = ({ route }: Props) => {
  return (
    <View style={styles.container}>
      <Text>{route.params.textToDisplay}</Text>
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
