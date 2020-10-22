import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SECONDARY_TEXT } from "../../constants/colors";
import { translate } from "../../services/translation/Translate";
import { Coordinates } from "../../model/user/Coordinates";
import { UnfilledButton } from "../ui/UnfilledButton";
import { storeUserLocation } from "../../store/actions/matches/matches";

type Props = {
  coordinates: Coordinates;
  userLocation: Coordinates;
  navigation: any;
  dispatch: any;
};

//TODO if marked we should display Edit, click to confirm
export const CoordinatesPicker = (props: Props) => {
  const locationHeader = translate("translation:addEditMatch:location");
  const markOnMap = translate("translation:addEditMatch:markOnMap");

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
          }}
        />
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
  markOnMapButtonContainer: {
    width: "50%",
    marginTop: 8,
  },
});
