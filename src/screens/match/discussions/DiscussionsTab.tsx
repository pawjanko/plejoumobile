import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { MatchScreenTopTabProps } from "../../../navigations/MatchScreenTopTabNavigator";
import { RouteProp } from "@react-navigation/native";
import { Discussion } from "../../../model/match-details/Discussion";
import { DiscussionCard } from "../../../components/match-details/DiscussionCard";
import { SECONDARY_TEXT, WHITE } from "../../../constants/colors";
import { DiscussionInput } from "../../../components/match-details/DiscusscionInput";
import { translate } from "../../../services/translation/Translate";

type DiscussionScreenRouteProp = RouteProp<
  MatchScreenTopTabProps,
  "Discussions"
>;

type Props = {
  route: DiscussionScreenRouteProp;
};

export const DiscussionsTab = ({ route }: Props) => {
  const discussions: Discussion[] = route.params.discussions;
  // TODO add new discussion to state
  const [newDiscussion, setNewDiscussion] = useState("");

  return (
    <View style={styles.screen}>
      <View style={styles.discussionsContainer}>
        <FlatList
          data={discussions}
          keyExtractor={(item, index) => item.dateTime + index.toString()}
          renderItem={({ item: discussion }: { item: Discussion }) => (
            <DiscussionCard discussion={discussion} />
          )}
        />
      </View>
      <View style={styles.inputContainer}>
        <View style={styles.inputHeaderContainer}>
          <Text style={styles.inputHeaderText}>
            {translate("translation:matchDetails:yourComment")}
          </Text>
        </View>
        <DiscussionInput
          inputValue={newDiscussion}
          onChangeText={(text: string) => setNewDiscussion(text)}
          //TODO action to add discussion
          onAddDiscussion={() => {}}
          placeholder={translate("translation:matchDetails:writeComment")}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    backgroundColor: WHITE,
    height: "100%",
    width: "100%",
  },
  discussionsContainer: {
    marginTop: 24,
    width: "100%",
  },
  inputContainer: {
    flex: 1,
    marginTop: 8,
    marginBottom: 26,
  },
  inputHeaderContainer: {
    marginBottom: 4,
  },
  inputHeaderText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 16,
    fontSize: 13,
    color: SECONDARY_TEXT,
  },
});
