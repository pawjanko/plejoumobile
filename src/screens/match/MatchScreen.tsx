import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { MatchStackParamList } from "../../navigations/MatchNavigator";
import { RouteProp } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { translate } from "../../services/translation/Translate";
import { fetchMatchDetails } from "../../store/actions/match-details/match-details";
import { MatchScreenTopTabNavigator } from "../../navigations/MatchScreenTopTabNavigator";
import { mapToDate, mapToTime } from "../../services/mapper/DateMapper";
import { BasicInformationHeader } from "../../components/match-details/BasicInformationHeader";
import { INDICATOR, PRIMARY_TEXT, WHITE } from "../../constants/colors";
import { Button } from "../../components/ui/Button";
import { LevelIcon } from "../../../assets/icons/level/LevelIcon";
import { DateIcon } from "../../../assets/icons/date/DateIcon";
import { PriceIcon } from "../../../assets/icons/price/PriceIcon";
import { RootState } from "../../store/store";

type MatchScreenRouteProp = RouteProp<MatchStackParamList, "Match">;

type Props = {
  route: MatchScreenRouteProp;
};

export const MatchScreen = ({ route }: Props) => {
  const dispatch = useDispatch();
  const { matchDetails, error } = useSelector(
    (state: RootState) => state.matchDetails
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const refreshMessage = translate("translation:matchSearch:refresh");
  const errorMessage = translate("translation:matchSearch:errorHeadline");
  const loadingMessage = translate("translation:matchSearch:lackOfMatches");
  const today = translate("translation:matchDetails:today");
  const join = translate("translation:matchDetails:join");

  const loadMatchDetails = useCallback(async () => {
    await dispatch(fetchMatchDetails(route.params.id));
  }, [dispatch]);

  useEffect(() => {
    setIsLoading(true);
    loadMatchDetails().then(() => {
      setIsLoading(false);
    });
  }, [dispatch, loadMatchDetails]);

  let displayedMatch;
  if (error) {
    displayedMatch = (
      <View style={styles.centered}>
        <Text>{errorMessage}</Text>
        <Button title={refreshMessage} onPress={loadMatchDetails} />
      </View>
    );
  } else if (isLoading) {
    displayedMatch = (
      <View style={styles.centered}>
        <ActivityIndicator size={"large"} testID={"activityIndicator"} />
      </View>
    );
  } else if (!isLoading && matchDetails == null) {
    displayedMatch = (
      <View testID={"lackOfData"} style={styles.centered}>
        <Text>{loadingMessage}</Text>
      </View>
    );
  } else {
    const startDateTime = new Date(matchDetails.startDateTime);
    const endDateTime = new Date(matchDetails.endDateTime);
    let startDate = mapToDate(startDateTime);
    const startTime = mapToTime(startDateTime);
    const endTime = mapToTime(endDateTime);
    if (startDateTime.toDateString() === new Date().toDateString()) {
      startDate = today;
    }
    const takenSpots =
      (matchDetails.participants != null
        ? matchDetails.participants.length
        : 0) +
      "/" +
      matchDetails.spots;

    displayedMatch = (
      <View>
        <View style={styles.addressContainer}>
          <Text style={styles.addressText}>
            {matchDetails.location.street} {matchDetails.location.streetNumber},{" "}
            {matchDetails.location.city}
          </Text>
        </View>
        <View style={styles.mapContainer}>
          <Image source={require("../../../assets/images/sample_map.png")} />
        </View>

        <BasicInformationHeader
          headerText={startDate + " | " + startTime + " - " + endTime}
          iconComponent={<DateIcon />}
        />
        <BasicInformationHeader
          headerText={
            matchDetails.price.amount + " " + matchDetails.price.currency
          }
          iconComponent={<PriceIcon />}
        />
        <BasicInformationHeader
          headerText={matchDetails.level}
          iconComponent={<LevelIcon />}
        />
        <View style={styles.touchableStyle}>
          <Button title={join} onPress={() => {}} />
        </View>
        <View style={styles.border} />
        <View style={styles.tabContainer}>
          <MatchScreenTopTabNavigator
            hostName={matchDetails.host.name}
            description={matchDetails.description}
            takenSpots={takenSpots}
            activityEntries={matchDetails.activityEntries}
            discussions={matchDetails.discussions}
            participants={matchDetails.participants}
          />
        </View>
      </View>
    );
  }

  return (
    // TODO VirtualizedLists should never be nested inside plain ScrollViews with the same orientation - use another VirtualizedList-backed container instead.
    // huge discussion about it https://github.com/GeekyAnts/NativeBase/issues/2947
    <ScrollView style={styles.screen}>{displayedMatch}</ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    backgroundColor: WHITE,
    height: "100%",
    width: "100%",
    paddingHorizontal: 16,
    flex: 1,
    flexDirection: "column",
  },
  addressContainer: {
    width: "100%",
    marginBottom: 24,
  },
  addressText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    fontSize: 23,
    lineHeight: 32,
    color: PRIMARY_TEXT,
  },
  mapContainer: {
    width: "100%",
    height: 96,
    overflow: "hidden",
    borderRadius: 8,
    marginBottom: 24,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  touchableStyle: {
    width: "100%",
    marginTop: 8,
    marginBottom: 24,
  },
  tabContainer: {
    width: "100%",
    height: "100%",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  border: {
    marginBottom: 12,
    borderBottomWidth: 1,
    borderStyle: "solid",
    borderBottomColor: INDICATOR,
  },
});
