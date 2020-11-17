import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { RED_ERROR, SECONDARY_TEXT } from "../../constants/colors";
import { translate } from "../../services/translation/Translate";
import { Coordinates } from "../../model/user/Coordinates";
import { UnfilledButton } from "../ui/UnfilledButton";
import { storeUserLocation } from "../../store/actions/matches/matches";

type Props = {
  coordinates: Coordinates;
  userLocation: Coordinates;
  navigation: any;
  dispatch: any;
  validityAlert: boolean;
};

//TODO during implementation of match edit - if marked, we should display checkbox.
export const CoordinatesPicker = (props: Props) => {
  const locationHeader = translate("translation:addEditMatch:location");
  const markOnMap = translate("translation:addEditMatch:markOnMap");
  const errorMessage = translate(
    "translation:addEditMatch:inputErrors:coordinates"
  );

  const [touched, setTouched] = useState<boolean>(false);
  const isValid =
    props.coordinates !== null && props.coordinates !== props.userLocation;

  useEffect(() => {
    setTouched(props.validityAlert);
  }, [props.validityAlert]);

  return (
    <View style={styles.descriptionContainer}>
      <View>
        <Text style={styles.descriptionText}>{locationHeader}</Text>
      </View>
      <View style={styles.markOnMapButtonContainer}>
        <UnfilledButton
          title={markOnMap}
          onPress={() => {
            props.dispatch(storeUserLocation());
            if (!props.userLocation && !props.coordinates) {
              return;
            }
            props.navigation.navigate("Map", {
              coordinates: props.coordinates
                ? props.coordinates
                : props.userLocation,
              readonly: false,
            });
            //TODO to check if it's necessary on actual app
            setTimeout(() => setTouched(true), 500);
          }}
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
  markOnMapButtonContainer: {
    width: "50%",
    marginTop: 8,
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
