import React from "react";
import { StyleSheet, View } from "react-native";
import { SortingButton } from "./SortingButton";
import { translate } from "../../services/translation/Translate";
import { SortingOption } from "../../model/match/SortingOption";

type Props = {
  sortingOption: any;
  onPress: (arg: SortingOption) => void;
};

export const SortingComponent = ({ sortingOption, onPress }: Props) => {
  return (
    <View style={styles.sortContainer}>
      <SortingButton
        title={translate("translation:matchSearch:sort:distance")}
        onPress={() => onPress(SortingOption.DISTANCE)}
        sortBy={SortingOption.DISTANCE === sortingOption}
      />
      <SortingButton
        title={translate("translation:matchSearch:sort:participants")}
        onPress={() => onPress(SortingOption.PARTICIPANTS)}
        sortBy={SortingOption.PARTICIPANTS === sortingOption}
      />
      <SortingButton
        title={translate("translation:matchSearch:sort:latest")}
        onPress={() => onPress(SortingOption.DATE)}
        sortBy={SortingOption.DATE === sortingOption}
      />
      <SortingButton
        title={translate("translation:matchSearch:sort:price")}
        onPress={() => onPress(SortingOption.PRICE)}
        sortBy={SortingOption.PRICE === sortingOption}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  sortContainer: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-around",
  },
});
