import React, { useCallback, useEffect, useState } from "react";
import {
  Button,
  Text,
  FlatList,
  StyleSheet,
  View,
  ActivityIndicator,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { MatchStackParamList } from "../../navigations/MainNavigator";
import { Match } from "../../model/match/Match";
import { Icon } from "@ui-kitten/components";
import { TouchableButton } from "../../components/ui/TouchableButton";
import { Input } from "../../components/ui/Input";
import { MatchCard } from "../../components/match/MatchCard";
import { Location } from "../../model/match/Location";
import { useDispatch, useSelector } from "react-redux";
import { SortingOption } from "../../model/match/SortingOption";
import { translate } from "../../services/translation/Translate";
import { fetchMatches, sortMatches } from "../../store/actions/matches";
import { RootState } from "../../store/store";

type MatchSearchScreenNavigationProp = StackNavigationProp<
  MatchStackParamList,
  "MatchSearch"
>;

type Props = {
  navigation: MatchSearchScreenNavigationProp;
};

export const MatchSearchScreen = ({ navigation }: Props) => {
  const { matches, error } = useSelector((state: RootState) => state.matches);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const dispatch = useDispatch();
  const refreshMessage = translate("translation:matchSearch:refresh");
  const errorMessage = translate("translation:matchSearch:errorHeadline");
  const loadingMessage = translate("translation:matchSearch:lackOfMatches");
  const enterLocation = translate("translation:matchSearch:enterLocation");

  const loadMatches = useCallback(async () => {
    await dispatch(fetchMatches());
  }, [dispatch]);

  useEffect(() => {
    setIsLoading(true);
    loadMatches().then(() => {
      setIsLoading(false);
    });
  }, [dispatch, loadMatches]);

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

  let listOfMatches = (
    <FlatList
      data={matches}
      refreshing={isLoading}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item: match }: { item: Match }) => (
        <MatchCard match={match} onMatchPress={() => pressItemHandler(match)} />
      )}
    />
  );

  if (error) {
    listOfMatches = (
      <View style={styles.centered}>
        <Text>{errorMessage}</Text>
        <Button title={refreshMessage} onPress={loadMatches} />
      </View>
    );
  } else if (isLoading) {
    listOfMatches = (
      <View style={styles.centered}>
        <ActivityIndicator size={"large"} testID={"activityIndicator"} />
      </View>
    );
  } else if (!isLoading && matches.length === 0) {
    listOfMatches = (
      <View testID={"lackOfMatches"} style={styles.centered}>
        <Text>{loadingMessage}</Text>
      </View>
    );
  }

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
          placeholder={enterLocation}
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
      <View style={styles.listContainer}>{listOfMatches}</View>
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
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
