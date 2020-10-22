import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { LocationIcon } from "../../../assets/icons/location/LocationIcon";
import {
  INDICATOR,
  PRIMARY_TEXT,
  TEXT_PLACEHOLDER,
  WHITE,
} from "../../constants/colors";
import * as Permissions from "expo-permissions";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { storeUserLocation } from "../../store/actions/matches/matches";

type Props = {
  inputValue: any;
  onChangeText: (arg: string) => void;
  placeholder: string;
};

//TODO fix problem with keyboard
export const AddressInput = (props: Props) => {
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(false);
  const { userLocation } = useSelector((state: RootState) => state.matches);
  const dispatch = useDispatch();

  useEffect(() => {
    if (userLocation) {
      setIsLocationEnabled(true);
    }
  }, [userLocation]);

  useEffect(() => {
    const getPermission = async () => {
      const result = await Permissions.getAsync(Permissions.LOCATION);
      if (result.status === "granted") {
        setIsLocationEnabled(true);
      }
    };
    getPermission().catch((reason) => console.log(reason));
    if (isLocationEnabled && !userLocation) {
      locationHandler();
    }
  }, [isLocationEnabled]);

  const locationHandler = () => {
    dispatch(storeUserLocation());
  };

  let locationIcon;
  if (!isLocationEnabled) {
    locationIcon = (
      <TouchableOpacity onPress={locationHandler}>
        <View style={styles.datePickerContainer}>
          <Image
            style={styles.icon}
            source={require("../../../assets/icons/set-location/set_location.png")}
          />
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.localizationContainer}>
      <View style={styles.inputContainer}>
        <View style={styles.icon}>
          <LocationIcon />
        </View>
        <TextInput
          style={styles.input}
          value={props.inputValue}
          onChangeText={props.onChangeText}
          placeholder={props.placeholder}
          placeholderTextColor={TEXT_PLACEHOLDER}
        />
      </View>
      {locationIcon}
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
    width: "50%",
    marginLeft: 8,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  icon: {
    marginLeft: 12,
    width: 18,
    height: 18,
  },
});
