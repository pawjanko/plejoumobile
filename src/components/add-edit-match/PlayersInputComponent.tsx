import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { RED_ERROR, SECONDARY_TEXT } from "../../constants/colors";
import { PlayersInput } from "./PlayersInput";
import { translate } from "../../services/translation/Translate";

type Props = {
  onPlayersCountChange: (inputValue: string, inputValidity: boolean) => void;
  onMaxPlayersChange: (inputValue: string, inputValidity: boolean) => void;
  validityAlert: boolean;
};

export const PlayersInputComponent = (props: Props) => {
  const playersCountHeader = translate("translation:addEditMatch:playersCount");
  const enterPlayersCount = translate(
    "translation:addEditMatch:enterPlayersCount"
  );
  const maxPlayersHeader = translate("translation:addEditMatch:maxPlayers");
  const enterMaxPlayers = translate("translation:addEditMatch:enterMaxPlayers");
  const from = translate("translation:addEditMatch:from");
  const errorMessagePlayersCount = translate(
    "translation:addEditMatch:inputErrors:playersCount"
  );
  const errorMessageMaxPlayers = translate(
    "translation:addEditMatch:inputErrors:maxPlayers"
  );
  const errorMessageTooManyPlayers = translate(
    "translation:addEditMatch:inputErrors:tooManyPlayers"
  );

  const [playersCount, setPlayersCount] = useState<string>("");
  const [arePlayersCountValid, setArePlayersCountValid] = useState<boolean>(
    false
  );
  const [playersCountTouched, setPlayersCountTouched] = useState<boolean>(
    false
  );
  const [maxPlayers, setMaxPlayers] = useState<string>("");
  const [areMaxPlayersValid, setAreMaxPlayersValid] = useState<boolean>(false);
  const [maxPlayersTouched, setMaxPlayersTouched] = useState<boolean>(false);
  const [areInputPlayersValid, setArePlayersInputValid] = useState<boolean>(
    true
  );

  useEffect(() => {
    if (playersCountTouched) {
      props.onPlayersCountChange(playersCount, arePlayersCountValid);
      setArePlayersCountValid(arePlayersCountValid);
    }
  }, [playersCount, maxPlayers]);

  useEffect(() => {
    if (maxPlayersTouched) {
      props.onMaxPlayersChange(maxPlayers, areMaxPlayersValid);
      setAreMaxPlayersValid(areMaxPlayersValid);
    }
  }, [maxPlayers, playersCount]);

  useEffect(() => {
    if (
      maxPlayersTouched &&
      playersCountTouched &&
      areMaxPlayersValid &&
      arePlayersCountValid &&
      parseInt(maxPlayers) <= parseInt(playersCount)
    ) {
      props.onPlayersCountChange(playersCount, false);
      props.onMaxPlayersChange(maxPlayers, false);
      setArePlayersInputValid(false);
    } else {
      setArePlayersInputValid(true);
    }
  }, [playersCount, maxPlayers]);

  const playersCountHandler = (
    inputValue: string,
    inputValidity: boolean,
    isTouched: boolean
  ) => {
    setPlayersCount(inputValue);
    setArePlayersCountValid(inputValidity);
    setPlayersCountTouched(isTouched);
  };

  const maxPlayersHandler = (
    inputValue: string,
    inputValidity: boolean,
    isTouched: boolean
  ) => {
    setMaxPlayers(inputValue);
    setAreMaxPlayersValid(inputValidity);
    setMaxPlayersTouched(isTouched);
  };

  return (
    <View>
      <View style={styles.playersContainer}>
        <View style={styles.searchedPlayerContainer}>
          <View>
            <Text style={styles.descriptionText}>{playersCountHeader}</Text>
          </View>
          <View>
            <PlayersInput
              onChange={playersCountHandler}
              placeholder={enterPlayersCount}
              validityAlert={props.validityAlert}
            />
            {!arePlayersCountValid && playersCountTouched && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{errorMessagePlayersCount}</Text>
              </View>
            )}
          </View>
        </View>

        <View>
          <View style={{ flex: 1 }}>
            <View style={styles.fromPlayersContainer}>
              <Text style={styles.descriptionText}>{from}</Text>
            </View>
          </View>
        </View>

        <View style={styles.maxPlayersContainer}>
          <View>
            <Text style={styles.descriptionText}>{maxPlayersHeader}</Text>
          </View>
          <View>
            <PlayersInput
              onChange={maxPlayersHandler}
              placeholder={enterMaxPlayers}
              validityAlert={props.validityAlert}
            />
            {!areMaxPlayersValid && maxPlayersTouched && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{errorMessageMaxPlayers}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
      {!areInputPlayersValid && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errorMessageTooManyPlayers}</Text>
        </View>
      )}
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
    justifyContent: "flex-start",
    marginTop: 32,
  },
  maxPlayersContainer: {
    flex: 1,
  },
  errorContainer: {
    marginTop: 12,
  },
  errorText: {
    fontFamily: "Muli",
    color: RED_ERROR,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: "900",
  },
});
