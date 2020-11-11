import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { MatchSearchStackParamList } from "../../../navigations/MatchSearchNavigator";
import { PRIMARY_TEXT, WHITE } from "../../../constants/colors";
import { translate } from "../../../services/translation/Translate";
import { User } from "../../../model/user/User";
import { ParticipantCard } from "../../../components/match-details/ParticipantCard";

type MatchScreenRouteProp = RouteProp<MatchSearchStackParamList, "Participants">;

type Props = {
  route: MatchScreenRouteProp;
};

export const ParticipantsScreen = ({ route }: Props) => {
  const participants = route.params.participants;

  return (
    <View style={styles.screen}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>
          {translate("translation:matchDetails:participants")}
        </Text>
      </View>
      <View>
        <FlatList
          data={participants}
          keyExtractor={(item, index) => item.id + index.toString()}
          renderItem={({
            item: participant,
            index: itemIndex,
          }: {
            item: User;
            index: number;
          }) => (
            <ParticipantCard
              participant={participant}
              participantIndex={itemIndex}
              participantLength={participants.length}
            />
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    backgroundColor: WHITE,
    flex: 1,
    flexDirection: "column",
    paddingHorizontal: 16,
  },
  headerContainer: {
    marginBottom: 24,
  },
  headerText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    lineHeight: 29,
    fontSize: 23,
    color: PRIMARY_TEXT,
  },
});
