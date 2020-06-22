import React from "react";
import { Button } from "@ui-kitten/components";
import { StyleSheet, View } from "react-native";
import { StackParamList } from "../../navigations/HomeNavigator";
import { StackNavigationProp } from "@react-navigation/stack";

type HomeScreenNavigationProp = StackNavigationProp<StackParamList, "Home">;

type HomeScreenProps = {
  navigation: HomeScreenNavigationProp;
};

export const HomeScreen = (props: HomeScreenProps) => {
  return (
    <View style={styles.container}>
      <Button
        onPress={() =>
          props.navigation.navigate("Child", {
            textToDisplay: "Let's display something funny there",
            title: "FUNNY TITLE",
          })
        }
      >
        Move to child screen
      </Button>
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
