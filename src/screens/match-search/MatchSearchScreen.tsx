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
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../App";
import { SortingOption } from "../../model/match/SortingOption";
import { sortMatches } from "../../store/actions/matches";
import { translate } from "../../services/translation/Translate";

type MatchSearchScreenNavigationProp = StackNavigationProp<
  MatchStackParamList,
  "MatchSearch"
>;

type Props = {
  navigation: MatchSearchScreenNavigationProp;
};

export const MatchSearchScreen = ({ navigation }: Props) => {
  const matches = useSelector((state: RootState) => state.matches.matches);
  const dispatch = useDispatch();

  //TODO default value should be set with usage of user's localization
  const [location, setLocation] = useState<Location>({
    street: "Klecinska",
    streetNumber: "123",
    city: "Breslau",
  });

  const [sortingOption, setSortingOption] = useState<SortingOption>(
    SortingOption.DISTANCE
  );

  const sortByHandler = (sortingOption: SortingOption) => {
    setSortingOption(sortingOption);
    dispatch(sortMatches(sortingOption));
  };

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
          placeholder="Enter location"
        />
      </View>
      <View style={styles.sortContainer}>
        <TouchableButton
          title={translate("translation:matchSearch:sort:distance")}
          onPress={() => sortByHandler(SortingOption.DISTANCE)}
          sortBy={SortingOption.DISTANCE === sortingOption}
        />
        <TouchableButton
          title={translate("translation:matchSearch:sort:participants")}
          onPress={() => sortByHandler(SortingOption.PARTICIPANTS)}
          sortBy={SortingOption.PARTICIPANTS === sortingOption}
        />
        <TouchableButton
          title={translate("translation:matchSearch:sort:price")}
          onPress={() => sortByHandler(SortingOption.PRICE)}
          sortBy={SortingOption.PRICE === sortingOption}
        />
        <TouchableButton
          title={translate("translation:matchSearch:sort:latest")}
          onPress={() => sortByHandler(SortingOption.DATE)}
          sortBy={SortingOption.DATE === sortingOption}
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
