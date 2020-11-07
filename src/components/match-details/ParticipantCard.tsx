import React from "react";
import { User } from "../../model/user/User";
import { Image, StyleSheet, Text, View } from "react-native";
import { INDICATOR, PRIMARY_TEXT } from "../../constants/colors";

type Props = {
  participant: User;
  participantIndex: number;
  participantLength: number;
};

export const ParticipantCard = (props: Props) => {
  const participant = props.participant;
  return (
    <View>
      <View style={styles.participantContainer}>
        <View>
          <Image
            style={styles.icon}
            source={require("../../../assets/icons/users/user_circle.png")}
          />
        </View>
        <View>
          <Text style={styles.participantNameText}>{participant.name}</Text>
        </View>
      </View>
      <View
        style={
          props.participantLength - 1 === props.participantIndex
            ? {}
            : styles.border
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  participantContainer: {
    height: 56,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginRight: 16,
    width: 32,
    height: 32,
  },
  participantNameText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 18,
    fontSize: 14,
    color: PRIMARY_TEXT,
  },
  border: {
    borderBottomWidth: 1,
    borderStyle: "solid",
    borderBottomColor: INDICATOR,
  },
});
