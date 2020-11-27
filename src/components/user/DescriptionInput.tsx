import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import {
  INDICATOR,
  PRIMARY_TEXT,
  RED_ERROR,
  SECONDARY_TEXT,
  TEXT_PLACEHOLDER,
  WHITE,
} from "../../constants/colors";
import { translate } from "../../services/translation/Translate";
import { useDispatch } from "react-redux";
import { changeUser } from "../../store/actions/user/user";
import { ModifyUserDto } from "../../transport/dtos/ModifyUserDto";
import { User } from "../../model/user/User";

type Props = {
  user: User;
};

export const DescriptionInput = (props: Props) => {
  const aboutMeHeader = translate("translation:userProfile:aboutMeHeader");
  const aboutMePlaceholder = translate(
    "translation:userProfile:aboutMePlaceholder"
  );
  const errorMessage = translate(
    "translation:addEditMatch:inputErrors:description"
  );
  const dispatch = useDispatch();

  const [description, setDescription] = useState<string>(
    props.user.description
  );
  const [isValid, setIsValid] = useState<boolean>(true);
  const [touched, setTouched] = useState<boolean>(false);

  const textChangedHandler = (textInput: string) => {
    let isValid = true;
    if (!textInput || textInput.length > 100) {
      isValid = false;
    }
    setDescription(textInput);
    setIsValid(isValid);
  };

  const lostFocusHandler = () => {
    setTouched(true);
    const areDescriptionsDifferent =
      props.user.description.trim() !== description.trim();
    if (isValid && areDescriptionsDifferent) {
      const modifiedData: ModifyUserDto = {
        description: description,
        email: props.user.email,
      };
      dispatch(changeUser(props.user.id, modifiedData));
    }
  };

  return (
    <View style={styles.descriptionContainer}>
      <View>
        <Text style={styles.descriptionHeaderText}>{aboutMeHeader}</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          multiline={true}
          style={styles.input}
          value={description}
          onChangeText={textChangedHandler}
          onBlur={lostFocusHandler}
          placeholder={aboutMePlaceholder}
          placeholderTextColor={TEXT_PLACEHOLDER}
          textAlignVertical={"top"}
        />
      </View>
      {!isValid && touched && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  descriptionContainer: {
    marginTop: 24,
    width: "100%",
  },
  descriptionHeaderText: {
    fontFamily: "semiBold600",
    fontStyle: "normal",
    lineHeight: 16,
    fontSize: 13,
    color: SECONDARY_TEXT,
  },
  inputContainer: {
    flexDirection: "row",
    height: 84,
    borderRadius: 10,
    borderColor: INDICATOR,
    borderStyle: "solid",
    borderWidth: 1,
    alignItems: "baseline",
    justifyContent: "flex-start",
    backgroundColor: WHITE,
    marginTop: 4,
  },
  input: {
    flex: 1,
    marginLeft: 16,
    fontFamily: "regular400",
    fontStyle: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
    marginTop: 12,
    marginRight: 16,
  },
  errorContainer: {
    marginTop: 12,
  },
  errorText: {
    fontFamily: "semiBold600",
    color: RED_ERROR,
    fontSize: 13,
    lineHeight: 16,
  },
});
