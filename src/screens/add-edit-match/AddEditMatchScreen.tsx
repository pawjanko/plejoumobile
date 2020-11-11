import React, { useCallback, useEffect, useReducer, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { PRIMARY_TEXT, WHITE } from "../../constants/colors";
import { translate } from "../../services/translation/Translate";
import { LocationInput } from "../../components/add-edit-match/LocationInput";
import { FilledButton } from "../../components/ui/FilledButton";
import { DatePicker } from "../../components/add-edit-match/DatePicker";
import { ConfirmationPicker } from "../../components/add-edit-match/ConfirmationPicker";
import { LevelPicker } from "../../components/add-edit-match/LevelPicker";
import { DescriptionInput } from "../../components/add-edit-match/DescriptionInput";
import { RouteProp } from "@react-navigation/native";
import { MatchStackParamList } from "../../navigations/MatchNavigator";
import { StackNavigationProp } from "@react-navigation/stack";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { addNewMatch } from "../../store/actions/matches/matches";
import { CreateMatchDto } from "../../transport/dtos/CreateMatchDto";
import { mapToDate, mapToTime } from "../../services/mapper/DateMapper";
import { CoordinatesPicker } from "../../components/add-edit-match/CoordinatesPicker";
import { PlayersInputComponent } from "../../components/add-edit-match/PlayersInputComponent";
import { TimePickerComponent } from "../../components/add-edit-match/TimePickersComponent";
import { PriceComponent } from "../../components/add-edit-match/PriceComponent";
import { Price } from "../../model/match/Price";

type MatchScreenRouteProp = RouteProp<MatchStackParamList, "AddEditMatch">;

type MatchScreenNavigationProp = StackNavigationProp<
  MatchStackParamList,
  "AddEditMatch"
>;

const FORM_INPUT_UPDATE = "UPDATE";

const formReducer = (state: any, action: any) => {
  if (action.type === FORM_INPUT_UPDATE) {
    const updatedValues = {
      ...state.inputValues,
      [action.inputId]: action.inputValue,
    };
    const updatedValidations = {
      ...state.inputValidations,
      [action.inputId]: action.inputValidity,
    };
    let updatedFormIsValid = true;
    for (const inputId in updatedValidations) {
      updatedFormIsValid = updatedFormIsValid && updatedValidations[inputId];
    }
    return {
      inputValues: updatedValues,
      inputValidations: updatedValidations,
      formIsValid: updatedFormIsValid,
    };
  }
  return state;
};

type Props = {
  route: MatchScreenRouteProp;
  navigation: MatchScreenNavigationProp;
};

export const AddEditMatchScreen = ({ route, navigation }: Props) => {
  const addMatch = translate("translation:addEditMatch:addMatch");
  const createMatchHeader = translate("translation:addEditMatch:createMatch");

  const dispatch = useDispatch();
  const { userLocation } = useSelector((state: RootState) => state.matches);
  const { userId } = useSelector((state: RootState) => state.auth);
  const [validityAlert, setValidityAlert] = useState<boolean>(false);

  useEffect(() => {
    const coordinates = route.params.coordinates;
    if (
      (coordinates != undefined || coordinates !== null) &&
      coordinates !== userLocation
    ) {
      inputChangeHandler("coordinates", coordinates, true);
    } else {
      inputChangeHandler("coordinates", null, false);
    }
  }, [route]);

  const [formState, dispatchFormState] = useReducer(formReducer, {
    inputValues: {
      location: null,
      date: null,
      description: null,
      coordinates: null,
      gameLevel: null,
      confirmation: null,
      playersCount: null,
      maxPlayers: null,
      price: null,
      startTime: null,
      endTime: null,
    },
    inputValidations: {
      location: false,
      date: false,
      description: false,
      coordinates: false,
      gameLevel: false,
      confirmation: false,
      playersCount: false,
      maxPlayers: false,
      price: false,
      startTime: false,
      endTime: false,
    },
    formIsValid: false,
  });


  const createMatchHandler = async () => {
    if (!formState.formIsValid) {
      setValidityAlert(true);
      return;
    }
    const createMatchDto: CreateMatchDto = {
      hostId: userId,
      locationName: formState.inputValues.location,
      coordinates: formState.inputValues.coordinates,
      date: mapToDate(formState.inputValues.date),
      startTime: mapToTime(formState.inputValues.startTime),
      endTime: mapToTime(formState.inputValues.endTime),
      price: formState.inputValues.price,
      freeSpots: parseInt(formState.inputValues.playersCount),
      maxSpots: parseInt(formState.inputValues.maxPlayers),
      confirmation: formState.inputValues.confirmation,
      level: formState.inputValues.gameLevel,
      description: formState.inputValues.description,
    };
    console.log(createMatchDto)
    dispatch(addNewMatch(createMatchDto));
    //TODO currently back, but should to user's matches
    navigation.goBack();
  };

  const inputChangeHandler = useCallback(
    (inputIdentifier, inputValue, inputValidity) => {
      dispatchFormState({
        type: FORM_INPUT_UPDATE,
        inputId: inputIdentifier,
        inputValue: inputValue,
        inputValidity: inputValidity,
      });
    },
    [dispatchFormState]
  );

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>{addMatch}</Text>
      </View>
      <LocationInput
        onChange={(inputValue: string, inputValidity: boolean) =>
          inputChangeHandler("location", inputValue, inputValidity)
        }
        validityAlert={validityAlert}
      />
      <CoordinatesPicker
        coordinates={formState.inputValues.coordinates}
        dispatch={dispatch}
        navigation={navigation}
        userLocation={userLocation}
        validityAlert={validityAlert}
      />
      <DatePicker
        onChange={(pickedDate: Date, inputValidity: boolean) =>
          inputChangeHandler("date", pickedDate, inputValidity)
        }
        validityAlert={validityAlert}
      />
      <TimePickerComponent
        onStartTimeChange={(inputValue: Date, inputValidity: boolean) =>
          inputChangeHandler("startTime", inputValue, inputValidity)
        }
        onEndTimeChange={(inputValue: Date, inputValidity: boolean) =>
          inputChangeHandler("endTime", inputValue, inputValidity)
        }
        validityAlert={validityAlert}
      />
      <PriceComponent
        onChange={(inputValue: Price, inputValidity: boolean) =>
          inputChangeHandler("price", inputValue, inputValidity)
        }
        validityAlert={validityAlert}
      />
      <PlayersInputComponent
        onPlayersCountChange={(inputValue: string, inputValidity: boolean) =>
          inputChangeHandler("playersCount", inputValue, inputValidity)
        }
        onMaxPlayersChange={(inputValue: string, inputValidity: boolean) =>
          inputChangeHandler("maxPlayers", inputValue, inputValidity)
        }
        validityAlert={validityAlert}
      />
      <ConfirmationPicker
        onChange={(inputValue: string, inputValidity: boolean) =>
          inputChangeHandler("confirmation", inputValue, inputValidity)
        }
        validityAlert={validityAlert}
      />
      <LevelPicker
        onChange={(inputValue: string, inputValidity: boolean) =>
          inputChangeHandler("gameLevel", inputValue, inputValidity)
        }
        validityAlert={validityAlert}
      />
      <DescriptionInput
        onChange={(inputValue: string, inputValidity: boolean) =>
          inputChangeHandler("description", inputValue, inputValidity)
        }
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
