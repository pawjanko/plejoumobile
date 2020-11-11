import React, { useEffect, useState } from "react";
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
  onChange: (
    inputValue: Date,
    inputValidity: boolean,
    touched: boolean
  ) => void;
  placeholder: string;
  validityAlert: boolean;
};

//TODO changes in style of DateTimePicker are only available by changing android native styles what is not able
// with usage of expo
export const TimePicker = (props: Props) => {
  const initialValue = new Date(Date.now());
  const [show, setShow] = useState<boolean>(false);
  const [time, setTime] = useState<Date>(initialValue);
  const [isValid, setIsValid] = useState<boolean>(false);
  const [touched, setTouched] = useState<boolean>(false);

  useEffect(() => {
    setTouched(props.validityAlert);
  }, [props.validityAlert]);

  useEffect(() => {
    if (touched) {
      props.onChange(time, isValid, touched);
    }
  }, [time, isValid, touched]);

  const onChange = (event: any, selectedTime: any) => {
    setShow(Platform.OS === "ios");
    if (selectedTime == undefined && event.type === "dismissed") {
      setTouched(true);
      setIsValid(false);
    } else if (selectedTime != undefined) {
      selectedTime.setSeconds(0, 0);
      setTouched(true);
      setIsValid(true);
      setTime(selectedTime);
    }
  };

  let displayedText = (
    <Text style={styles.datePlaceholder}>{props.placeholder}</Text>
  );
  if (time && isValid) {
    displayedText = <Text style={styles.filledDate}>{mapToTime(time)}</Text>;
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
