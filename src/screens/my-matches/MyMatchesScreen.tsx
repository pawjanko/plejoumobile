import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { translate } from "../../services/translation/Translate";
import { BACKGROUND, PRIMARY_TEXT } from "../../constants/colors";
import { fetchUserMatches } from "../../store/actions/my-matches/my-matches";
import { MyMatchesTopTabNavigator } from "../../navigations/MyMatchesTopTabNavigator";
import { StackNavigationProp } from "@react-navigation/stack";
import { MyMatchesStackParamList } from "../../navigations/MyMatchesNavigator";
import { RootState } from "../../store/store";

export type MyMatchesScreenNavigationProp = StackNavigationProp<
  MyMatchesStackParamList,
  "MyMatches"
>;

//TODO check if passing matches from here wouldn;t be a better idea (slightly slow component rendering)
export const MyMatchesScreen = () => {
  const myMatchesHeader = translate("translation:myMatches:header");

  const { userId } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadMatches = useCallback(async () => {
    dispatch(fetchUserMatches(userId));
  }, [dispatch]);

  useEffect(() => {
    loadMatches().then(() => {
      setIsLoading(false);
    });
  }, [dispatch, loadMatches]);

  return (
    <View style={styles.screen}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>{myMatchesHeader}</Text>
      </View>
      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size={"large"} />
        </View>
      ) : (
        <View style={styles.tabContainer}>
          <MyMatchesTopTabNavigator />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    marginTop: StatusBar.currentHeight,
    backgroundColor: BACKGROUND,
    height: "100%",
    width: "100%",
    paddingHorizontal: 16,
    flex: 1,
    flexDirection: "column",
  },
  headerContainer: {
    width: "100%",
    marginTop: 72,
    marginBottom: 8,
  },
  headerText: {
    fontFamily: "extraBold800",
    fontStyle: "normal",
    fontSize: 23,
    lineHeight: 32,
    color: PRIMARY_TEXT,
  },
  tabContainer: {
    flex: 1,
    marginTop: 24,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
