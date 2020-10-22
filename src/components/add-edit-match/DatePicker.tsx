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
  SECONDARY_TEXT,
  TEXT_PLACEHOLDER,
  WHITE,
} from "../../constants/colors";
import DateTimePicker from "@react-native-community/datetimepicker";
import { mapToDate } from "../../services/mapper/DateMapper";
import { translate } from "../../services/translation/Translate";

type Props = {
  inputValue: Date;
  onPickedDate: (arg: Date) => void;
};

//TODO changes in style of DateTimePicker are only available by changing android native styles what is not able
// with usage of expo
export const DatePicker = (props: Props) => {
  const dateHeader = translate("translation:addEditMatch:date");
  const enterDate = translate("translation:addEditMatch:enterDate");

  const initialValue = new Date(Date.now());
  const [date, setDate] = useState<Date>(initialValue);
  const [show, setShow] = useState<boolean>(false);

  const onChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === "ios");
    setDate(currentDate);
    props.onPickedDate(currentDate);
  };

  let displayedText = <Text style={styles.datePlaceholder}>{enterDate}</Text>;
  if (props.inputValue) {
    displayedText = (
      <Text style={styles.filledDate}>{mapToDate(props.inputValue)}</Text>
    );
  }

  return (
    <View style={styles.descriptionContainer}>
      <View>
        <Text style={styles.descriptionText}>{dateHeader}</Text>
      </View>
      <View style={styles.localizationContainer}>
        <View style={styles.inputContainer}>
          <View style={styles.datePickerContainer}>
            <Image
              style={styles.icon}
              source={require("../../../assets/icons/date/date.png")}
            />
          </View>
          <TouchableOpacity style={styles.input} onPress={() => setShow(true)}>
            {displayedText}
          </TouchableOpacity>
          {show && (
            <DateTimePicker
              style={styles.input}
              mode={"date"}
              value={date}
              is24Hour={true}
              onChange={(event, date) => onChange(event, date)}
            />
          )}
        </View>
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
  datePickerContainer: {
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
