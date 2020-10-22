import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SECONDARY_TEXT } from "../../constants/colors";
import { PlayersInput } from "./PlayersInput";
import { translate } from "../../services/translation/Translate";

type Props = {
  searchedPlayers: string;
  onChangedSearchedPlayers: (arg: string) => void;
  maxPlayers: string;
  onChangedMaxPlayers: (arg: string) => void;
};

export const PlayersInputComponent = (props: Props) => {
  const searchedPlayersHeader = translate(
    "translation:addEditMatch:searchedPlayers"
  );
  const enterSearchedPlayers = translate(
    "translation:addEditMatch:enterSearchedPlayersCount"
  );
  const maxPlayersHeader = translate(
    "translation:addEditMatch:maxPlayersCount"
  );
  const enterMaxPlayers = translate("translation:addEditMatch:enterMaxPlayers");
  const from = translate("translation:addEditMatch:from");

  return (
    <View style={styles.playersContainer}>
      <View style={styles.searchedPlayerContainer}>
        <View>
          <Text style={styles.descriptionText}>{searchedPlayersHeader}</Text>
        </View>
        <PlayersInput
          inputValue={props.searchedPlayers}
          onChangeText={(text) => props.onChangedSearchedPlayers(text)}
          placeholder={enterSearchedPlayers}
        />
      </View>
      <View>
        <View style={{ flex: 1 }} />
        <View style={styles.fromPlayersContainer}>
          <Text style={styles.descriptionText}>{from}</Text>
        </View>
      </View>
      <View style={styles.maxPlayersContainer}>
        <View>
          <Text style={styles.descriptionText}>{maxPlayersHeader}</Text>
        </View>
        <PlayersInput
          inputValue={props.maxPlayers}
          onChangeText={(text) => props.onChangedMaxPlayers(text)}
          placeholder={enterMaxPlayers}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  descriptionText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "600",
    lineHeight: 16,
    fontSize: 13,
    color: SECONDARY_TEXT,
  },
  playersContainer: {
    marginTop: 16,
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  searchedPlayerContainer: {
    flex: 1,
  },
  fromPlayersContainer: {
    flex: 1,
    marginLeft: 8,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  maxPlayersContainer: {
    flex: 1,
  },
});
