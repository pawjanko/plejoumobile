import React from "react";
import { translate } from "../../../services/translation/Translate";
import { useSelector } from "react-redux";
import { RootState } from "../../../store/store";
import { MyMatches } from "../../../components/my-matches/MyMatches";
import { MyMatchesScreenNavigationProp } from "../MyMatchesScreen";

type Props = {
  navigation: MyMatchesScreenNavigationProp;
};

export const FinishedMatchesTab = ({ navigation }: Props) => {
  const noFinishedMatches = translate(
    "translation:myMatches:noFinishedMatches"
  );

  const { finishedMatches, error } = useSelector(
    (state: RootState) => state.myMatches
  );

  return (
    <MyMatches
      matches={finishedMatches}
      navigation={navigation}
      noMatchesMessage={noFinishedMatches}
      error={error}
    />
  );
};
