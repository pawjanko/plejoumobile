import React, { useCallback } from "react";
import {
  Button,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import { fetchUserMatches } from "../../store/actions/my-matches/my-matches";
import { Match } from "../../model/match/Match";
import { MatchCard } from "../match/MatchCard";
import { translate } from "../../services/translation/Translate";
import { BACKGROUND } from "../../constants/colors";
import { MyMatchesScreenNavigationProp } from "../../screens/my-matches/MyMatchesScreen";

export type Props = {
  navigation: MyMatchesScreenNavigationProp;
  matches: Match[];
  error: boolean;
  noMatchesMessage: string;
};

export const MyMatches = (props: Props) => {
  const refreshMessage = translate("translation:myMatches:refresh");
  const errorMessage = translate("translation:myMatches:errorHeadline");
  const dispatch = useDispatch();

  //TODO why is it here?
  const loadMatches = useCallback(async () => {
    //TODO should be userId from authData
    dispatch(fetchUserMatches("573e1fb3-c1bc-4567-8fcd-d10f8e369123"));
  }, [dispatch]);

  const pressItemHandler = (match: Match) => {
    props.navigation.navigate("Match", {
      id: match.id,
    });
  };

  let matches = (
    <FlatList
      data={props.matches}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item: match }: { item: Match }) => (
        <MatchCard match={match} onMatchPress={() => pressItemHandler(match)} />
      )}
    />
  );

  if (props.error) {
    matches = (
      <View style={styles.centered}>
        <Text>{errorMessage}</Text>
        <Button title={refreshMessage} onPress={loadMatches} />
      </View>
    );
  } else if (props.matches.length === 0) {
    matches = (
      <View style={styles.centered}>
        <Text>{props.noMatchesMessage}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.cardContainer}>{matches}</View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    backgroundColor: BACKGROUND,
    height: "100%",
    width: "100%",
    flex: 1,
    flexDirection: "column",
  },
  cardContainer: {
    marginTop: 24,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
