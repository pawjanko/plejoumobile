import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { PRIMARY_TEXT, WHITE } from "../../constants/colors";
import { translate } from "../../services/translation/Translate";
import { LocationTextInput } from "../../components/add-edit-match/LocationTextInput";
import { FilledButton } from "../../components/ui/FilledButton";
import { DatePicker } from "../../components/add-edit-match/DatePicker";
import { PriceInput } from "../../components/add-edit-match/PriceInput";
import { ConfirmationPicker } from "../../components/add-edit-match/ConfirmationPicker";
import { LevelPicker } from "../../components/add-edit-match/LevelPicker";
import { DescriptionInput } from "../../components/add-edit-match/DescriptionInput";
import { RouteProp } from "@react-navigation/native";
import { MatchStackParamList } from "../../navigations/MatchNavigator";
import { StackNavigationProp } from "@react-navigation/stack";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { Coordinates } from "../../model/user/Coordinates";
import { addNewMatch } from "../../store/actions/matches/matches";
import { CreateMatchDto } from "../../transport/dtos/CreateMatchDto";
import { mapToDate, mapToTime } from "../../services/mapper/DateMapper";
import { CoordinatesPicker } from "../../components/add-edit-match/CoordinatesPicker";
import { IsFreeCheckbox } from "../../components/add-edit-match/IsFreeCheckbox";
import { PlayersInputComponent } from "../../components/add-edit-match/PlayersInputComponent";
import { TimePickerComponent } from "../../components/add-edit-match/TimePickersComponent";

type MatchScreenRouteProp = RouteProp<MatchStackParamList, "AddEditMatch">;

type MatchScreenNavigationProp = StackNavigationProp<
  MatchStackParamList,
  "AddEditMatch"
>;

type Props = {
  route: MatchScreenRouteProp;
  navigation: MatchScreenNavigationProp;
};

export const AddEditMatchScreen = ({ route, navigation }: Props) => {
  const addMatch = translate("translation:addEditMatch:addMatch");
  const createMatchHeader = translate("translation:addEditMatch:createMatch");

  const dispatch = useDispatch();
  const { userLocation } = useSelector((state: RootState) => state.matches);

  useEffect(() => {
    setCoordinates(route.params.coordinates);
  }, [route]);

  const [location, setLocation] = useState<string>("");
  const [coordinates, setCoordinates] = useState<Coordinates>(null);
  const [date, setDate] = useState<Date>(null);
  const [startTime, setStartTime] = useState<Date>(null);
  const [endTime, setEndTime] = useState<Date>(null);
  const [price, setPrice] = useState<string>(null);
  const [isMatchFree, setIsMatchFree] = useState<boolean>(false);
  const [searchedPlayers, setSearchedPlayers] = useState<string>(null);
  const [maxPlayers, setMaxPlayers] = useState<string>(null);
  const [wayOfConfirmation, setWayOfConfirmation] = useState<string>("");
  const [gameLevel, setGameLevel] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const createMatchHandler = async () => {
    const createMatchDto: CreateMatchDto = {
      //TODO should be userId
      hostId: "573e1fb3-c1bc-4567-8fcd-d10f8e369123",
      locationName: location,
      coordinates: coordinates,
      date: mapToDate(date),
      startTime: mapToTime(startTime),
      endTime: mapToTime(endTime),
      price: {
        amount: parseInt(price),
        currency: "PLN",
        isFree: isMatchFree,
      },
      freeSpots: parseInt(searchedPlayers),
      maxSpots: parseInt(maxPlayers),
      wayOfConfirmation: wayOfConfirmation,
      level: gameLevel,
      description: description,
    };
    await dispatch(addNewMatch(createMatchDto));
    //TODO currently back, but should to user's matches
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>{addMatch}</Text>
      </View>
      <LocationTextInput
        inputValue={location}
        onChangeText={(text) => setLocation(text)}
      />
      <CoordinatesPicker
        coordinates={coordinates}
        dispatch={dispatch}
        navigation={navigation}
        userLocation={userLocation}
      />
      <DatePicker
        inputValue={date}
        onPickedDate={(dateReceived) => setDate(dateReceived)}
      />
      <TimePickerComponent
        startTime={startTime}
        onStartTimeChange={(timeReceived) => setStartTime(timeReceived)}
        endTime={endTime}
        onEndTimeChange={(timeReceived) => setEndTime(timeReceived)}
      />
      {!isMatchFree && (
        <PriceInput
          inputValue={price}
          onChangeText={(price) => setPrice(price)}
        />
      )}
      <IsFreeCheckbox
        inputValue={isMatchFree}
        onValueChange={(isFree) => setIsMatchFree(isFree)}
      />
      <PlayersInputComponent
        searchedPlayers={searchedPlayers}
        onChangedSearchedPlayers={(number) => setSearchedPlayers(number)}
        maxPlayers={maxPlayers}
        onChangedMaxPlayers={(number) => setMaxPlayers(number)}
      />
      <ConfirmationPicker
        inputValue={wayOfConfirmation}
        onChangeText={(text) => setWayOfConfirmation(text)}
      />
      <LevelPicker
        inputValue={gameLevel}
        onChangeText={(text) => setGameLevel(text)}
      />
      <DescriptionInput
        inputValue={description}
        onChangeText={(text) => setDescription(text)}
      />

      <View style={styles.addEditButtonContainer}>
        <FilledButton title={createMatchHeader} onPress={createMatchHandler} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    backgroundColor: WHITE,
    height: "100%",
    width: "100%",
    paddingHorizontal: 16,
    flex: 1,
    flexDirection: "column",
  },
  headerContainer: {
    width: "100%",
    marginBottom: 8,
  },
  headerText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    fontSize: 23,
    lineHeight: 32,
    color: PRIMARY_TEXT,
  },
  addEditButtonContainer: {
    width: "100%",
    marginTop: 24,
    marginBottom: 24,
  },
});
