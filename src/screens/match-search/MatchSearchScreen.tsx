import React, { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { MatchStackParamList } from "../../navigations/MainNavigator";
import { Match } from "../../model/match/Match";
import { Icon } from "@ui-kitten/components";
import { TouchableButton } from "../../components/ui/TouchableButton";
import { Input } from "../../components/ui/Input";
import { MatchCard } from "../../components/match/MatchCard";
import { Location } from "../../model/match/Location";

type MatchSearchScreenNavigationProp = StackNavigationProp<
  MatchStackParamList,
  "MatchSearch"
>;

type Props = {
  navigation: MatchSearchScreenNavigationProp;
};

export const MatchSearchScreen = ({ navigation }: Props) => {
  const matches: Match[] = require("../../data/matches.json");

  //TODO default value should be set with usage of user's localization
  const [location, setLocation] = useState<Location>({
    street: "Klecinska",
    streetNumber: "123",
    city: "Breslau",
  });
  //TODO only one of them can be active at the time
  const [sortByDistance, setSortByDistance] = useState<boolean>(true);
  const [sortByParticipants, setSortByParticipants] = useState<boolean>(false);
  const [sortByFree, setSortByFree] = useState<boolean>(false);
  const [sortByDate, setSortByDate] = useState<boolean>(false);

  const pressItemHandler = (match: Match) => {
    navigation.navigate("Match", {
      textToDisplay:
        match.location.street +
        " " +
        match.location.streetNumber +
        ", " +
        match.location.city,
      title: match.id.toString(),
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.localizationContainer}>
        <Icon style={styles.icon} fill="black" name="pin" />
        <Input
          inputValue={location.street}
          onChangeText={(text: string) =>
            setLocation({
              street: text,
              streetNumber: location.streetNumber,
              city: location.city,
            })
          }
        />
      </View>
      <View style={styles.sortContainer}>
        <TouchableButton
          title={"Najblizsze"}
          onPress={() => setSortByDistance(!sortByDistance)}
          sortBy={sortByDistance}
        />
        <TouchableButton
          title={"Max graczy"}
          onPress={() => setSortByParticipants(!sortByParticipants)}
          sortBy={sortByParticipants}
        />
        <TouchableButton
          title={"Free"}
          onPress={() => setSortByFree(!sortByFree)}
          sortBy={sortByFree}
        />
        <TouchableButton
          title={"Najnowsze"}
          onPress={() => setSortByDate(!sortByDate)}
          sortBy={sortByDate}
        />
      </View>
      <View style={styles.listContainer}>
        <FlatList
          data={matches}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item: match }: { item: Match }) => (
            <MatchCard
              match={match}
              onMatchPress={() => pressItemHandler(match)}
            />
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  localizationContainer: {
    marginLeft: 30,
    flexDirection: "row",
    height: "10%",
    justifyContent: "center",
    alignItems: "center",
  },
  sortContainer: {
    marginHorizontal: 30,
    flexDirection: "row",
    height: "10%",
    justifyContent: "center",
    alignItems: "center",
  },
  listContainer: {
    height: "75%",
  },
  icon: {
    marginHorizontal: 10,
    width: 32,
    height: 32,
  },
});
