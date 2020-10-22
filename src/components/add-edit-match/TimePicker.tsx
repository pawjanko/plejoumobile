import React, { useState } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  INDICATOR,
  PRIMARY_TEXT,
  RED,
  TEXT_PLACEHOLDER,
  WHITE,
} from "../../constants/colors";
import DateTimePicker from "@react-native-community/datetimepicker";
import { mapToTime } from "../../services/mapper/DateMapper";

type Props = {
  inputValue: Date;
  onPickedTime: (arg: Date) => void;
  placeholder: string;
};

//TODO changes in style of DateTimePicker are only available by changing android native styles what is not able
// with usage of expo
export const TimePicker = (props: Props) => {
  const initialValue = new Date(Date.now());
  const [time, setTime] = useState<Date>(initialValue);
  const [show, setShow] = useState<boolean>(false);

  const onChange = (event: any, selectedTime: any) => {
    const currentTime = selectedTime || time;
    setShow(Platform.OS === "ios");
    setTime(currentTime);
    props.onPickedTime(currentTime);
  };

  let displayedText = (
    <Text style={styles.datePlaceholder}>{props.placeholder}</Text>
  );
  if (props.inputValue) {
    displayedText = (
      <Text style={styles.filledDate}>{mapToTime(props.inputValue)}</Text>
    );
  }

  return (
    <View style={styles.localizationContainer}>
      <View style={styles.inputContainer}>
        <View style={styles.timePickerContainer}>
          <Image
            style={styles.icon}
            source={require("../../../assets/icons/time/time.png")}
          />
        </View>
        <TouchableOpacity style={styles.input} onPress={() => setShow(true)}>
          {displayedText}
        </TouchableOpacity>
        {show && (
          <DateTimePicker
            textColor={RED}
            style={styles.input}
            mode={"time"}
            value={time}
            is24Hour={true}
            onChange={(event, date) => onChange(event, date)}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  localizationContainer: {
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
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  timePickerContainer: {
    marginRight: 8,
  },
  input: {
    width: "100%",
    marginLeft: 8,
  },
  icon: {
    marginLeft: 16,
    width: 18,
    height: 18,
  },
  filledDate: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  datePlaceholder: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: TEXT_PLACEHOLDER,
  },
});
