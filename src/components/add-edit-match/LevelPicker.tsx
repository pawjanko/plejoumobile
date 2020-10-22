import React from "react";
import { StyleSheet, Text, View } from "react-native";

import {
  INDICATOR,
  PRIMARY_TEXT,
  SECONDARY_TEXT,
  WHITE,
} from "../../constants/colors";
import { translate } from "../../services/translation/Translate";
import { Picker } from "@react-native-community/picker";

type Props = {
  inputValue: string;
  onChangeText: (arg: string) => void;
};

//TODO changes in style of Pickers items are only available for IOS or by changing android native styles what is
// not available with usage of expo. In future we may think about creating our own component.
export const LevelPicker = (props: Props) => {
  const levelOfGameHeader = translate("translation:addEditMatch:level");

  const easy = translate("translation:addEditMatch:easyLevel");
  const medium = translate("translation:addEditMatch:mediumLevel");
  const hard = translate("translation:addEditMatch:hardLevel");

  const handleChangeOption = (value: any) => {
    if (value !== 0) {
      props.onChangeText(value);
    }
  };

  return (
    <View style={styles.descriptionContainer}>
      <View>
        <Text style={styles.descriptionText}>{levelOfGameHeader}</Text>
      </View>
      <View style={styles.inputContainer}>
        <Picker
          mode={"dropdown"}
          selectedValue={props.inputValue}
          style={styles.input}
          onValueChange={(itemValue) => handleChangeOption(itemValue)}
        >
          <Picker.Item label={""} value={0} />
          <Picker.Item label={easy} value={"BASIC"} />
          <Picker.Item label={medium} value={"INTERMEDIATE"} />
          <Picker.Item label={hard} value={"ADVANCED"} />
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
    flex: 1,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
});
