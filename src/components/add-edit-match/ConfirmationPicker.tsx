import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Picker } from "@react-native-community/picker";
import {
  INDICATOR,
  PRIMARY_TEXT,
  SECONDARY_TEXT,
  WHITE,
} from "../../constants/colors";
import { translate } from "../../services/translation/Translate";

type Props = {
  inputValue: string;
  onChangeText: (arg: string) => void;
};

//TODO changes in style of Pickers items are only available for IOS or by changing android native styles what is
// not available with usage of expo. In future we may think about creating our own component.
export const ConfirmationPicker = (props: Props) => {
  const wayOfConfirmingPlayersHeader = translate(
    "translation:addEditMatch:playersConfirmation"
  );
  const chooseWayOfConfirmingPlayers = translate(
    "translation:addEditMatch:choosePlayersConfirmation"
  );

  const host = translate("translation:addEditMatch:host");
  const lack = translate(
    "translation:addEditMatch:lack"
  );

  const handleChangeOption = (value: any) => {
    if (value !== 0) {
      props.onChangeText(value);
    }
  };

  return (
    <View style={styles.descriptionContainer}>
      <View>
        <Text style={styles.descriptionText}>
          {wayOfConfirmingPlayersHeader}
        </Text>
      </View>
      <View style={styles.inputContainer}>
        <Picker
          mode={"dropdown"}
          selectedValue={props.inputValue}
          style={styles.input}
          prompt={chooseWayOfConfirmingPlayers}
          onValueChange={(itemValue) => handleChangeOption(itemValue)}
        >
          <Picker.Item label={""} value={0} />
          <Picker.Item label={lack} value={"WITHOUT"} />
          <Picker.Item label={host} value={"HOST"} />
        </Picker>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  descriptionContainer: {
    marginTop: 16,
    width: "100%",
  },
  descriptionText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "600",
    lineHeight: 16,
    fontSize: 13,
    color: SECONDARY_TEXT,
  },
  inputContainer: {
    flexDirection: "row",
    height: 42,
    borderRadius: 10,
    borderColor: INDICATOR,
    borderStyle: "solid",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: WHITE,
    marginTop: 4,
  },
  input: {
    transform: [{ scaleX: 0.95 }, { scaleY: 0.95 }],
    width: "100%",
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
});
