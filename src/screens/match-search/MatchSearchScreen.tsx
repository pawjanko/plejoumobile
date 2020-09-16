import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { MatchStackParamList } from "../../navigations/MatchNavigator";
import { Match } from "../../model/match/Match";
import { SortingButton } from "../../components/match/SortingButton";
import { AddressInput } from "../../components/match/AddressInput";
import { MatchCard } from "../../components/match/MatchCard";
import { Location } from "../../model/match/Location";
import { useDispatch, useSelector } from "react-redux";
import { SortingOption } from "../../model/match/SortingOption";
import { translate } from "../../services/translation/Translate";
import { fetchMatches, sortMatches } from "../../store/actions/matches/matches";
import { RootState } from "../../store/store";
import { BACKGROUND } from "../../constants/colors";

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
    street: "",
    city: "",
    streetNumber: "",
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
      id: match.id,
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
    <View style={styles.screen}>
      <AddressInput
        inputValue={location.street}
        onChangeText={(text: string) =>
          setLocation({ street: text, city: "", streetNumber: "" })
        }
        placeholder={enterLocation}
      />
      <View style={styles.sortContainer}>
        <SortingButton
          title={translate("translation:matchSearch:sort:price")}
          onPress={() => sortByHandler(SortingOption.PRICE)}
          sortBy={SortingOption.PRICE === sortingOption}
        />
        <SortingButton
          title={translate("translation:matchSearch:sort:distance")}
          onPress={() => sortByHandler(SortingOption.DISTANCE)}
          sortBy={SortingOption.DISTANCE === sortingOption}
        />
        <SortingButton
          title={translate("translation:matchSearch:sort:participants")}
          onPress={() => sortByHandler(SortingOption.PARTICIPANTS)}
          sortBy={SortingOption.PARTICIPANTS === sortingOption}
        />
        <SortingButton
          title={translate("translation:matchSearch:sort:latest")}
          onPress={() => sortByHandler(SortingOption.DATE)}
          sortBy={SortingOption.DATE === sortingOption}
        />
      </View>
      <View style={styles.cardContainer}>{listOfMatches}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    // @ts-ignore
    marginTop: StatusBar.currentHeight + 22,
    backgroundColor: BACKGROUND,
    height: "100%",
    width: "100%",
    paddingHorizontal: 16,
    flex: 1,
    flexDirection: "column",
  },
  sortContainer: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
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
