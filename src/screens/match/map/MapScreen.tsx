import React, { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import MapView, { MapEvent, Marker } from "react-native-maps";
import { RouteProp } from "@react-navigation/native";
import { MatchSearchStackParamList } from "../../../navigations/MatchSearchNavigator";
import { StackNavigationProp } from "@react-navigation/stack";
import { BLUE } from "../../../constants/colors";

type MatchScreenRouteProp = RouteProp<MatchSearchStackParamList, "Map">;

type MatchScreenNavigationProp = StackNavigationProp<
  MatchSearchStackParamList,
  "Map"
>;

type Props = {
  route: MatchScreenRouteProp;
  navigation: MatchScreenNavigationProp;
};

export const MapScreen = ({ route, navigation }: Props) => {
  const { coordinates, readonly } = route.params;
  const [selectedCoordinates, setSelectedCoordinates] = useState(coordinates);
  const initialMapRegion = {
    latitude: coordinates ? coordinates.latitude : 51.107883,
    longitude: coordinates ? coordinates.longitude : 17.038538,
    // \/ https://stackoverflow.com/questions/36685372/how-to-zoom-in-out-in-react-native-map/36688156#36688156
    latitudeDelta: 0.01522,
    longitudeDelta: 0.00821,
  };
  const [mapRegion, setMapRegion] = useState(initialMapRegion);
  const savePickedLocationHandler = useCallback(() => {
    if (!selectedCoordinates) {
      return;
    }
    navigation.navigate("AddEditMatch", { coordinates: selectedCoordinates });
  }, [selectedCoordinates]);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        return (
          !readonly && (
            <TouchableOpacity
              style={styles.headerButton}
              onPress={savePickedLocationHandler}
            >
              <Text style={styles.headerButtonText}>Save</Text>
            </TouchableOpacity>
          )
        );
      },
    });
  }, [navigation, selectedCoordinates]);

  const selectLocationHandler = (event: MapEvent) => {
    if (readonly) {
      return;
    }
    setSelectedCoordinates({
      latitude: event.nativeEvent.coordinate.latitude,
      longitude: event.nativeEvent.coordinate.longitude,
    });
    setMapRegion({
      latitude: event.nativeEvent.coordinate.latitude,
      longitude: event.nativeEvent.coordinate.longitude,
      latitudeDelta: 0.01522,
      longitudeDelta: 0.00821,
    });
  };

  let markerCoordinates;
  if (selectedCoordinates) {
    markerCoordinates = {
      latitude: selectedCoordinates.latitude,
      longitude: selectedCoordinates.longitude,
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
  headerButton: {
    marginHorizontal: 20,
  },
  headerButtonText: {
    fontSize: 16,
    fontFamily: "bold700",
    color: BLUE,
  },
});
