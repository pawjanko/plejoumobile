import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { RED_ERROR, SECONDARY_TEXT } from "../../constants/colors";
import { TimePicker } from "./TimePicker";
import { translate } from "../../services/translation/Translate";

type Props = {
  onStartTimeChange: (inputValue: Date, inputValidity: boolean) => void;
  onEndTimeChange: (inputValue: Date, inputValidity: boolean) => void;
  validityAlert: boolean;
};

export const TimePickerComponent = (props: Props) => {
  const startTimeHeader = translate("translation:addEditMatch:startTime");
  const endTimeHeader = translate("translation:addEditMatch:endTime");
  const enterHoursPlaceholder = "00:00";
  const startTimeErrorMessage = translate(
    "translation:addEditMatch:inputErrors:startTime"
  );
  const endTimeErrorMessage = translate(
    "translation:addEditMatch:inputErrors:endTime"
  );
  const comparisonErrorMessage = translate(
    "translation:addEditMatch:inputErrors:timeComparison"
  );

  const [startTime, setStartTime] = useState<Date>(null);
  const [isStartTimeValid, setIsStartTimeValid] = useState<boolean>(false);
  const [startTimeTouched, setStartTimeTouched] = useState<boolean>(false);
  const [endTime, setEndTime] = useState<Date>(null);
  const [isEndTimeValid, setIsEndTimeValid] = useState<boolean>(false);
  const [endTimeTouched, setEndTimeTouched] = useState<boolean>(false);
  const [arePickedTimesValid, setArePickedTimesValid] = useState<boolean>(true);

  useEffect(() => {
    if (startTimeTouched) {
      props.onStartTimeChange(startTime, isStartTimeValid);
    }
  }, [startTime, endTime]);

  useEffect(() => {
    if (endTimeTouched) {
      props.onEndTimeChange(endTime, isEndTimeValid);
    }
  }, [endTime, startTime]);

  useEffect(() => {
    if (
      isStartTimeValid &&
      startTimeTouched &&
      isEndTimeValid &&
      endTimeTouched &&
      endTime <= startTime
    ) {
      props.onStartTimeChange(startTime, false);
      props.onEndTimeChange(endTime, false);
      setArePickedTimesValid(false);
    } else {
      setArePickedTimesValid(true);
    }
  }, [startTime, endTime]);

  const startTimeHandler = (
    inputValue: Date,
    inputValidity: boolean,
    touched: boolean
  ) => {
    setStartTime(inputValue);
    setIsStartTimeValid(inputValidity);
    setStartTimeTouched(touched);
  };

  const endTimeHandler = (
    inputValue: Date,
    inputValidity: boolean,
    touched: boolean
  ) => {
    setEndTime(inputValue);
    setIsEndTimeValid(inputValidity);
    setEndTimeTouched(touched);
  };

  return (
    <View>
      <View style={styles.hourContainers}>
        <View style={styles.startTimeContainer}>
          <View>
            <Text style={styles.descriptionText}>{startTimeHeader}</Text>
          </View>
          <TimePicker
            onChange={startTimeHandler}
            placeholder={enterHoursPlaceholder}
            validityAlert={props.validityAlert}
          />
          {!isStartTimeValid && startTimeTouched && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{startTimeErrorMessage}</Text>
            </View>
          )}
        </View>
        <View style={styles.endTimeContainer}>
          <View>
            <Text style={styles.descriptionText}>{endTimeHeader}</Text>
          </View>
          <TimePicker
            onChange={endTimeHandler}
            placeholder={enterHoursPlaceholder}
            validityAlert={props.validityAlert}
          />
          {!isEndTimeValid && endTimeTouched && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{endTimeErrorMessage}</Text>
            </View>
          )}
        </View>
      </View>
      {!arePickedTimesValid && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{comparisonErrorMessage}</Text>
        </View>
      )}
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
