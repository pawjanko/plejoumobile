import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { INDICATOR, PRIMARY_TEXT, RED, WHITE } from "../../../constants/colors";
import { StackNavigationProp } from "@react-navigation/stack";
import { UserStackParamList } from "../../../navigations/UserNavigator";
import { translate } from "../../../services/translation/Translate";
import { RatesComponent } from "../../../components/user/RatesComponent";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "../../../store/actions/user/user";
import { RootState } from "../../../store/store";
import { DescriptionInput } from "../../../components/user/DescriptionInput";

type UserProfileNavigationProps = StackNavigationProp<
  UserStackParamList,
  "UserProfile"
>;

type Props = {
  navigation: UserProfileNavigationProps;
};

export const UserProfileScreen = ({ navigation }: Props) => {
  const errorHeadline = translate("translation:userProfile:errorHeadline");

  const dispatch = useDispatch();
  const { user, error } = useSelector((state: RootState) => state.user);
  const { userId } = useSelector((state: RootState) => state.auth);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (user) {
      setIsLoading(false);
    }
  }, [user]);

  const loadUser = useCallback(() => {
    dispatch(fetchUser(userId));
  }, [dispatch]);

  useEffect(() => {
    setIsLoading(true);
    loadUser();
  }, [dispatch]);

  let userComponent;
  if (error) {
    userComponent = (
      <View style={styles.centered}>
        <Text>{errorHeadline}</Text>
      </View>
    );
  } else if (isLoading) {
    userComponent = (
      <View style={styles.centered}>
        <ActivityIndicator size={"large"} color={RED} />
      </View>
    );
  } else {
    userComponent = (
      <View>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => navigation.navigate("Settings")}
        >
          <Image
            style={styles.icon}
            source={require("../../../../assets/icons/settings/settings.png")}
          />
        </TouchableOpacity>
        {/*TODO add feature responsible for adding a photo. e.g. Avatar + Accessory. Investigate problem with flickering*/}
        <View style={styles.avatarContainer}>
          <Image
            style={styles.avatar}
            source={require("../../../../assets/icons/avatar/avatar.png")}
          />
        </View>
        <View style={styles.headerContainer}>
          <Text style={styles.header}>{user.name}</Text>
        </View>
        <RatesComponent rates={user.rates} />
        <View style={styles.border} />
        <DescriptionInput user={user} />
      </View>
    );
  }
  return <ScrollView style={styles.screen}>{userComponent}</ScrollView>;
};

const styles = StyleSheet.create({
  screen: {
    marginTop: StatusBar.currentHeight,
    backgroundColor: WHITE,
    height: "100%",
    width: "100%",
    paddingHorizontal: 16,
    flex: 1,
    flexDirection: "column",
  },
  iconContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    marginTop: 24,
    marginRight: 8,
  },
  icon: {
    width: 22,
    height: 22,
  },
  avatarContainer: {
    marginTop: 72,
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 90,
    height: 90,
  },
  headerContainer: {
    flex: 1,
    alignItems: "center",
    marginTop: 24,
  },
  header: {
    fontFamily: "extraBold800",
    fontStyle: "normal",
    fontSize: 23,
    lineHeight: 29,
    color: PRIMARY_TEXT,
  },
  border: {
    marginTop: 24,
    borderBottomWidth: 1,
    borderStyle: "solid",
    borderBottomColor: INDICATOR,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
