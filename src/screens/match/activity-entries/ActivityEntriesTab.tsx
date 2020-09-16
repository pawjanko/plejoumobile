import React from "react";
import {FlatList, Image, StyleSheet, Text, View} from "react-native";
import {RouteProp} from "@react-navigation/native";
import {MatchScreenTopTabProps} from "../../../navigations/MatchScreenTopTabNavigator";
import {ActivityEntry} from "../../../model/match-details/ActivityEntry";
import {ActivityEntryCard} from "../../../components/match-details/ActivityEntryCard";
import {
    BACKGROUND,
    PRIMARY_TEXT,
    RED,
    SECONDARY_TEXT,
    WHITE,
} from "../../../constants/colors";
import {UsersIcon} from "../../../../assets/icons/users/UsersIcon";
import {translate} from "../../../services/translation/Translate";
import {StackNavigationProp} from "@react-navigation/stack";
import {MatchStackParamList} from "../../../navigations/MatchNavigator";

type ActivityEntriesScreenRouteProp = RouteProp<MatchScreenTopTabProps,
    "Information">;

type MatchScreenNavigationProp = StackNavigationProp<MatchStackParamList,
    "Match">;

type Props = {
    route: ActivityEntriesScreenRouteProp;
    navigation: MatchScreenNavigationProp;
};

export const ActivityEntriesTab = ({route, navigation}: Props) => {
    const hostName: string = route.params.hostName;
    const description: string = route.params.description;
    const takenSpots: string = route.params.takenSpots;
    const activityEntries: ActivityEntry[] = route.params.activityEntries;

    return (
        <View style={styles.screen}>
            <View style={styles.descriptionContainer}>
                <View>
                    <Text style={styles.descriptionText}>
                        {translate("translation:matchDetails:host")}
                    </Text>
                </View>
                <View style={styles.hostContainer}>
                    <View>
                        <Image
                            style={styles.hostIcon}
                            source={require("../../../../assets/icons/users/user.png")}
                        />
                    </View>
                    <Text style={styles.hostText}>{hostName}</Text>
                </View>
            </View>
            <View style={styles.descriptionContainer}>
                <View>
                    <Text style={styles.descriptionText}>
                        {translate("translation:matchDetails:description")}
                    </Text>
                </View>
                <View style={styles.detailedDescriptionContainer}>
                    {/*TODO spike how to create button "Expand more"*/}
                    <Text style={styles.detailedDescriptionText}>{description}</Text>
                </View>
            </View>

            <View style={styles.descriptionContainer}>
                <View>
                    <Text style={styles.descriptionText}>
                        {translate("translation:matchDetails:participants")}
                    </Text>
                </View>
                <View style={styles.participantsContainer}>
                    <View style={styles.participantsDataContainer}>
                        <View style={styles.icon}>
                            <UsersIcon/>
                        </View>
                        <Text style={styles.participantsText}>{takenSpots}</Text>
                    </View>
                    <View>
                        <Text
                            onPress={() => {
                                navigation.navigate("Participants", {
                                    participants: route.params.participants,
                                });
                            }}
                            style={styles.participantsButtonText}
                        >
                            {translate("translation:matchDetails:showParticipants")}
                        </Text>
                    </View>
                </View>
            </View>

            <View>
                <View style={styles.descriptionContainer}>
                    <Text style={styles.descriptionText}>
                        {translate("translation:matchDetails:activityEntries")}
                    </Text>
                </View>
                <View style={styles.activityEntriesContainer}>
                    <FlatList
                        data={activityEntries}
                        keyExtractor={(item, index) => item.dateTime + index.toString()}
                        renderItem={({
                                         item: activityEntry,
                                         index: itemIndex,
                                     }: {
                            item: ActivityEntry;
                            index: number;
                        }) => (
                            <ActivityEntryCard
                                activityEntry={activityEntry}
                                activityEntryIndex={itemIndex}
                                activityEntriesLength={activityEntries.length}
                            />
                        )}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: {
        backgroundColor: WHITE,
        height: "100%",
        width: "100%",
    },
    descriptionContainer: {
        marginTop: 24,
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
    hostContainer: {
        width: "100%",
        marginTop: 8,
        flexDirection: "row",
    },
    hostText: {
        fontFamily: "Muli",
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: 18,
        fontSize: 14,
        color: PRIMARY_TEXT,
    },
    detailedDescriptionContainer: {
        marginTop: 8,
        width: "100%",
    },
    detailedDescriptionText: {
        fontFamily: "Muli",
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: 20,
        fontSize: 14,
        color: PRIMARY_TEXT,
    },
    participantsContainer: {
        marginTop: 8,
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    participantsDataContainer: {
        flexDirection: "row",
    },
    participantsButtonText: {
        fontFamily: "Muli",
        fontStyle: "normal",
        fontWeight: "bold",
        lineHeight: 18,
        fontSize: 14,
        color: RED,
    },
    participantsText: {
        fontFamily: "Muli",
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: 18,
        fontSize: 14,
        color: PRIMARY_TEXT,
    },
    hostIcon: {
        marginRight: 8,
        width: 24,
        height: 24,
    },
    icon: {
        marginRight: 8,
        width: 18,
        height: 18,
    },
    activityEntriesContainer: {
        marginTop: 8,
        marginBottom: 24,
        overflow: "hidden",
        borderRadius: 8,
        backgroundColor: BACKGROUND,
    },
});
