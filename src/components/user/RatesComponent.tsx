import React from "react";
import { StyleSheet, View } from "react-native";
import { translate } from "../../services/translation/Translate";
import { Rate } from "../../model/user/Rate";
import { RateValue } from "../../model/user/RateValue";
import { RateRowComponent } from "./RateRowComponent";

type Props = {
  rates: Rate[];
};

export const RatesComponent = ({ rates }: Props) => {
  const greatPerformance = translate(
    "translation:userProfile:greatPerformance"
  );
  const didNotCome = translate("translation:userProfile:didNotCome");
  const teamPlayer = translate("translation:userProfile:teamPlayer");
  const wasLate = translate("translation:userProfile:wasLate");
  const wellPrepared = translate("translation:userProfile:wellPrepared");
  const didNotPay = translate("translation:userProfile:didNotPay");

  const getRateQuantity = (rateValue: RateValue) => {
    const rate = rates.find((rate) => rate.value === rateValue);
    if (rate) {
      return rate.quantity;
    } else {
      return 0;
    }
  };

  const greatPerformanceQuantity = getRateQuantity(RateValue.GREAT_PERFORMANCE);
  const didNotComeQuantity = getRateQuantity(RateValue.DID_NOT_COME);
  const teamPlayerQuantity = getRateQuantity(RateValue.TEAM_PLAYER);
  const wasLateQuantity = getRateQuantity(RateValue.WAS_LATE);
  const wellPreparedQuantity = getRateQuantity(RateValue.WELL_PREPARED);
  const didNotPayQuantity = getRateQuantity(RateValue.DID_NOT_PAY);

  return (
    <View style={styles.ratesContainer}>
      <RateRowComponent
        leftRateEmoji={"👍"}
        leftRateHeader={greatPerformance}
        leftRateQuantity={greatPerformanceQuantity}
        rightRateEmoji={"🤡"}
        rightRateHeader={didNotCome}
        rightRateQuantity={didNotComeQuantity}
      />
      <RateRowComponent
        leftRateEmoji={"🏅"}
        leftRateHeader={teamPlayer}
        leftRateQuantity={teamPlayerQuantity}
        rightRateEmoji={"⏰"}
        rightRateHeader={wasLate}
        rightRateQuantity={wasLateQuantity}
      />
      <RateRowComponent
        leftRateEmoji={"🎒"}
        leftRateHeader={wellPrepared}
        leftRateQuantity={wellPreparedQuantity}
        rightRateEmoji={"🤑"}
        rightRateHeader={didNotPay}
        rightRateQuantity={didNotPayQuantity}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  ratesContainer: {
    flex: 1,
    marginTop: 24,
  },
});
