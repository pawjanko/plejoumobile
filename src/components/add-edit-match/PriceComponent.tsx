import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { PriceAmountInput } from "./PriceAmountInput";
import { IsFreeCheckbox } from "./IsFreeCheckbox";
import { Price } from "../../model/match/Price";

type Props = {
  onChange: (inputValue: Price, inputValidity: boolean) => void;
  validityAlert: boolean;
};

export const PriceComponent = (props: Props) => {
  const [amount, setAmount] = useState<string>(null);
  const [isAmountValid, setIsAmountValid] = useState<boolean>(null);
  const [isMatchFree, setIsMatchFree] = useState<boolean>(false);

  useEffect(() => {
    if (isAmountValid && !isMatchFree) {
      const price = {
        amount: parseInt(amount),
        currency: "PLN",
        isFree: false,
      };
      props.onChange(price, true);
    } else if (isMatchFree) {
      const price = {
        amount: 0,
        currency: "PLN",
        isFree: isMatchFree,
      };
      setAmount(null);
      props.onChange(price, true);
    }
  }, [amount, isAmountValid, isMatchFree]);

  const amountChangedHandler = (inputValue: string, inputValidity: boolean) => {
    setAmount(inputValue);
    setIsAmountValid(inputValidity);
  };

  return (
    <View>
      {!isMatchFree && (
        <PriceAmountInput
          onChange={amountChangedHandler}
          validityAlert={props.validityAlert}
        />
      )}
      <IsFreeCheckbox
        inputValue={isMatchFree}
        onValueChange={(isFree) => setIsMatchFree(isFree)}
      />
    </View>
  );
};
