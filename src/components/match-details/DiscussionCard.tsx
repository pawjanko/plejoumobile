import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Discussion } from "../../model/match-details/Discussion";
import { mapToDate, mapToTime } from "../../services/mapper/DateMapper";
import { BACKGROUND, PRIMARY_TEXT } from "../../constants/colors";
import { ProfileCommentIcon } from "../../../assets/icons/menu-profile/ProfileCommentIcon";

type Props = {
  discussion: Discussion;
};

export const DiscussionCard = (props: Props) => {
  const discussion = props.discussion;
  const startDateTime = new Date(discussion.dateTime);
  const startDate = mapToDate(startDateTime);
  const startTime = mapToTime(startDateTime);
  // TODO add button Report
  return (
    <View style={styles.discussionCard}>
      <View style={styles.discussionHeaderContainer}>
        <View style={styles.icon}>
          <ProfileCommentIcon />
        </View>
        <View style={styles.discussionAuthorAndDateContainer}>
          <View style={styles.discussionAuthorContainer}>
            <Text style={styles.discussionAuthorText}>
              {discussion.author.name}
            </Text>
          </View>
          <View>
            <Text style={styles.discussionDateText}>
              {startDate} | {startTime}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.discussionCommentaryContainer}>
        <Text style={styles.discussionText}>{discussion.message}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  discussionCard: {
    marginBottom: 17,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: BACKGROUND,
    overflow: "hidden",
  },
  icon: {
    marginRight: 12,
    width: 32,
    height: 32,
  },
  discussionHeaderContainer: {
    marginTop: 16,
    marginBottom: 16,
    flexDirection: "row",
  },
  discussionAuthorAndDateContainer: {
    flexDirection: "column",
  },
  discussionAuthorContainer: {
    marginBottom: 4,
  },
  discussionAuthorText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    lineHeight: 18,
    fontSize: 14,
    color: PRIMARY_TEXT,
  },
  discussionDateText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 16,
    fontSize: 13,
    color: PRIMARY_TEXT,
  },
  discussionCommentaryContainer: {
    marginBottom: 16,
  },
  discussionText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 18,
    fontSize: 14,
    color: PRIMARY_TEXT,
  },
});
