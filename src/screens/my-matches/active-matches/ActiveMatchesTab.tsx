import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../store/store";
import { translate } from "../../../services/translation/Translate";
import { MyMatches } from "../../../components/my-matches/MyMatches";
import {MyMatchesScreenNavigationProp} from "../MyMatchesScreen";

type Props = {
  navigation: MyMatchesScreenNavigationProp;
};

export const ActiveMatchesTab = ({ navigation }: Props) => {
  const noActiveMatches = translate(
    "translation:myMatches:noActiveMatches"
  );

  const { activeMatches, error } = useSelector(
    (state: RootState) => state.myMatches
  );

  return (
    <MyMatches
      matches={activeMatches}
      navigation={navigation}
      noMatchesMessage={noActiveMatches}
      error={error}
    />
  );
};
