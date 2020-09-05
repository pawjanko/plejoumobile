import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ActivityEntry } from "../../model/match-details/ActivityEntry";
import { mapToDate, mapToTime } from "../../services/mapper/DateMapper";
import { BACKGROUND, INDICATOR, PRIMARY_TEXT } from "../../constants/colors";

type Props = {
  activityEntry: ActivityEntry;
  activityEntryIndex: number;
  activityEntriesLength: number;
};

export const ActivityEntryCard = (props: Props) => {
  const activityEntry = props.activityEntry;
  const startDateTime = new Date(activityEntry.dateTime);
  const startDate = mapToDate(startDateTime);
  const startTime = mapToTime(startDateTime);
  return (
    <View>
      <View style={styles.activityEntriesContainer}>
        <View style={styles.dateTimeContainer}>
          <Text style={styles.dateTimeText}>
            {startDate} | {startTime}
          </Text>
        </View>
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>
            {activityEntry.description}
          </Text>
        </View>
      </View>
      <View
        style={
          props.activityEntriesLength - 1 === props.activityEntryIndex
            ? {}
            : styles.border
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  activityEntriesContainer: {
    marginTop: 16,
    width: "100%",
    paddingHorizontal: 16,
    color: BACKGROUND,
  },
  dateTimeContainer: {
    width: "100%",
  },
  dateTimeText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 16,
    fontSize: 13,
    color: PRIMARY_TEXT,
  },
  descriptionContainer: {
    marginTop: 8,
    width: "100%",
    marginBottom: 16,
  },
  descriptionText: {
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
