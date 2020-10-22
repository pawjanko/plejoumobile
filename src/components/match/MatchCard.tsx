import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Match } from "../../model/match/Match";
import { translate } from "../../services/translation/Translate";
import { UsersIcon } from "../../../assets/icons/users/UsersIcon";
import { PRIMARY_TEXT, WHITE } from "../../constants/colors";
import { mapToDate, mapToTime } from "../../services/mapper/DateMapper";
import { LevelIcon } from "../../../assets/icons/level/LevelIcon";
import { PriceIcon } from "../../../assets/icons/price/PriceIcon";
import { FounderLabel } from "./FounderLabel";

type Props = {
  match: Match;
  onMatchPress: () => void;
};

export const MatchCard = ({ match, onMatchPress }: Props) => {
  const priceText =
    //TODO fix backend values where Price can't be null and make below statement based on isFree value
    match.price != null && match.price.amount != null
      ? match.price.amount + " " + match.price.currency
      : "Free";
  const startDate = mapToDate(new Date(match.startDate));
  const startTime = mapToTime(new Date(match.startDate));
  const endTime = mapToTime(new Date(match.endDate));
  let founderLabel;
  //TODO we logged user's id will equal founder one, we should display a founder label
  if (match.host.name === "participant 7") {
    founderLabel = <FounderLabel />;
  }
  return (
    <TouchableOpacity
      style={styles.touchable}
      onPress={onMatchPress}
      activeOpacity={0.8}
    >
      <View style={styles.matchContainer}>
        {founderLabel}
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>
            {match.location.street} {match.location.streetNumber},{" "}
            {match.location.city}
          </Text>
        </View>
        <View style={styles.dateContainer}>
          <Text style={styles.dataText}>
            {startDate} | {startTime} - {endTime}
          </Text>
        </View>

        <View style={styles.dataContainer}>
          <View style={styles.participantsContainer}>
            <View style={styles.icon}>
              <UsersIcon />
            </View>
            <View>
              <Text style={styles.dataText}>
                {match.participants != null ? match.participants.length : 0}/
                {match.spots} {translate("translation:matchCard:players")}
              </Text>
            </View>
          </View>

          <View style={styles.levelAndPriceContainer}>
            <View style={styles.levelContainer}>
              <View style={styles.icon}>
                <LevelIcon />
              </View>
              {/*TODO match level has to be translated*/}
              <View>
                <Text style={styles.dataText}>{match.level}</Text>
              </View>
            </View>
            <View style={styles.priceContainer}>
              <View style={styles.icon}>
                <PriceIcon />
              </View>
              <View>
                <Text style={styles.dataText}>{priceText}</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {},
  matchContainer: {
    marginBottom: 16,
    width: "100%",
    backgroundColor: WHITE,
    overflow: "hidden",
    borderRadius: 10,
    shadowColor: "#EEF1F8", //TODO
    paddingHorizontal: 16,
  },
  headerContainer: {
    marginTop: 16,
    width: "100%",
  },
  headerText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    lineHeight: 18,
    fontSize: 14,
    color: PRIMARY_TEXT,
  },
  dateContainer: {
    width: "100%",
    marginTop: 8,
  },
  dateText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 18,
    fontSize: 14,
    color: PRIMARY_TEXT,
  },
  dataContainer: {
    marginTop: 16,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  participantsContainer: {
    flex: 2,
    flexDirection: "row",
  },
  levelAndPriceContainer: {
    flex: 3,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  levelContainer: {
    marginRight: "auto",
    flexDirection: "row",
  },
  priceContainer: {
    flexDirection: "row",
  },
  dataText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 16,
    fontSize: 13,
    color: PRIMARY_TEXT,
  },
  icon: {
    marginRight: 8,
    width: 16,
    height: 16,
  },
});
