import React from "react";
import {
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  INDICATOR,
  PRIMARY_TEXT,
  TEXT_PLACEHOLDER,
} from "../../constants/colors";
import { SendMessageIcon } from "../../../assets/icons/send-message/SendMessageIcon";

type Props = {
  inputValue: any;
  onChangeText: (arg: string) => void;
  onAddDiscussion: () => void;
  placeholder: string;
};

//TODO maybe keyboard thing can be solved in a better way
export const DiscussionInput = (props: Props) => {
  return (
    <KeyboardAvoidingView style={styles.inputTextContainer}>
      <TextInput
        style={styles.input}
        value={props.inputValue}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        placeholderTextColor={TEXT_PLACEHOLDER}
      />
      <TouchableOpacity onPress={props.onAddDiscussion}>
        <View style={styles.icon}>
          <SendMessageIcon />
        </View>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputTextContainer: {
    flexDirection: "row",
    height: 42,
    borderRadius: 10,
    borderColor: INDICATOR,
    borderStyle: "solid",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  input: {
    width: "50%",
    marginLeft: 16,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  icon: {
    marginRight: 16,
    width: 18,
    height: 18,
  },
});
