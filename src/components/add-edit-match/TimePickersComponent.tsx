import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SECONDARY_TEXT } from "../../constants/colors";
import { TimePicker } from "./TimePicker";
import { translate } from "../../services/translation/Translate";

type Props = {
  startTime: Date;
  onStartTimeChange: (arg: Date) => void;
  endTime: Date;
  onEndTimeChange: (arg: Date) => void;
};

export const TimePickerComponent = (props: Props) => {
  const startTimeHeader = translate("translation:addEditMatch:startTime");
  const endTimeHeader = translate("translation:addEditMatch:endTime");
  const enterHoursPlaceholder = "00:00";

  return (
    <View style={styles.hourContainers}>
      <View style={styles.startTimeContainer}>
        <View>
          <Text style={styles.descriptionText}>{startTimeHeader}</Text>
        </View>
        <TimePicker
          inputValue={props.startTime}
          onPickedTime={props.onStartTimeChange}
          placeholder={enterHoursPlaceholder}
        />
      </View>
      <View style={styles.endTimeContainer}>
        <View>
          <Text style={styles.descriptionText}>{endTimeHeader}</Text>
        </View>
        <TimePicker
          inputValue={props.endTime}
          onPickedTime={props.onEndTimeChange}
          placeholder={enterHoursPlaceholder}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hourContainers: {
    marginTop: 16,
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  startTimeContainer: {
    flex: 1,
    marginRight: 11.5,
  },
  endTimeContainer: {
    flex: 1,
    marginLeft: 11.5,
  },
  descriptionText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "600",
    lineHeight: 16,
    fontSize: 13,
    color: SECONDARY_TEXT,
  },
});
