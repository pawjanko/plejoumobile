import React, { useState } from "react";
import { StyleSheet } from "react-native";
import MapView, { MapEvent, Marker } from "react-native-maps";
import { RouteProp } from "@react-navigation/native";
import { MatchStackParamList } from "../../../navigations/MatchNavigator";

type MatchScreenRouteProp = RouteProp<MatchStackParamList, "Map">;

type Props = {
  route: MatchScreenRouteProp;
};

export const MapScreen = ({ route }: Props) => {
  const { location, readonly } = route.params;
  const [selectedLocation, setSelectedLocation] = useState(location);

  const mapRegion = {
    latitude: location ? location.latitude : 51.107883,
    longitude: location ? location.longitude : 17.038538,
    // \/ https://stackoverflow.com/questions/36685372/how-to-zoom-in-out-in-react-native-map/36688156#36688156
    latitudeDelta: 0.01522,
    longitudeDelta: 0.00821,
  };

  const selectLocationHandler = (event: MapEvent) => {
    if (readonly) {
      return;
    }
    setSelectedLocation({
      streetNumber: location.streetNumber,
      city: location.city,
      street: location.street,
      latitude: event.nativeEvent.coordinate.latitude,
      longitude: event.nativeEvent.coordinate.longitude,
    });
  };

  let markerCoordinates;
  if (selectedLocation) {
    markerCoordinates = {
      latitude: selectedLocation.latitude,
      longitude: selectedLocation.longitude,
    };
  }

  return (
    <MapView
      style={styles.map}
      region={mapRegion}
      onPress={selectLocationHandler}
    >
      {markerCoordinates && (
        <Marker title="Picked Location" coordinate={markerCoordinates} />
      )}
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
