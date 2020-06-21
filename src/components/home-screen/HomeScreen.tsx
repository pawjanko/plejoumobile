import React from "react";
import { Button, Layout } from "@ui-kitten/components";
import { StyleSheet } from "react-native";

type HomeScreenProps = {
  buttonName: string;
};

export const HomeScreen = (props: HomeScreenProps) => {
  return (
    <Layout style={styles.container}>
      <Layout style={styles.container}>
        <Button>{props.buttonName}</Button>
      </Layout>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
