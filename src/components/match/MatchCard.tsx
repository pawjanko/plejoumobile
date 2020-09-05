import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Match } from "../../model/match/Match";
import { translate } from "../../services/translation/Translate";
import { UsersIcon } from "../../../assets/icons/user/UsersIcon";

type Props = {
  match: Match;
  onMatchPress: () => void;
};

export const MatchCard = ({ match, onMatchPress }: Props) => {
  const priceText =
    match.price != null
      ? match.price.amount + " " + match.price.currency
      : "Free";
  return (
    <TouchableOpacity style={styles.touchable} onPress={onMatchPress}>
      <View style={styles.matchContainer}>
        <View style={styles.header}>
          <Text style={{ fontWeight: "bold" }}>
            {match.location.street} {match.location.streetNumber},{" "}
            {match.location.city}
          </Text>
        </View>
        <View style={styles.header}>
          <Text>
            {match.startDate} - {match.endDate}
          </Text>
        </View>
        <View style={{ ...styles.header, ...styles.dataContainer }}>
          <View style={styles.level}>
            <Text>
              {translate("translation:matchCard:level")} {match.level}
            </Text>
          </View>
          <View style={styles.spots}>
            <View style={styles.icon}>
              <UsersIcon />
            </View>
            <Text>
              {match.participants != null ? match.participants.length : 0}/
              {match.spots}
            </Text>
          </View>
          <View style={styles.price}>
            <Text>{priceText}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    borderRadius: 10,
    borderColor: "grey",
    overflow: "hidden",
  },
  matchContainer: {
    height: 100,
    width: 350,
    margin: 10,
    shadowColor: "black",
    shadowOpacity: 0.26,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 5,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "grey",
  },
  header: {
    alignItems: "baseline",
    marginHorizontal: 15,
    marginVertical: 5,
  },
  dataContainer: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  level: {
    width: "30%",
  },
  spots: {
    alignItems: "center",
    justifyContent: "center",
    width: "40%",
    flexDirection: "row",
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
    width: 25,
    height: 25,
  },
  price: {
    alignItems: "flex-end",
    justifyContent: "center",
    width: "30%",
  },
});
