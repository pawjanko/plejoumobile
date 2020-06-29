import React from "react";
import { ScrollViewProps } from "react-native";
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from "react-native-keyboard-aware-scroll-view";

export const keyboardAvoidingViewDefaultProps: ScrollViewProps = {
  style: { flex: 1 },
  contentContainerStyle: { flexGrow: 1 },
  bounces: false,
  bouncesZoom: false,
  alwaysBounceVertical: false,
  alwaysBounceHorizontal: false,
};

// TODO use this component always, never KeyboardAwareScrollView directly
export const KeyboardAvoidingView = (props: KeyboardAwareScrollViewProps) => {
  return React.createElement(KeyboardAwareScrollView, {
    enableOnAndroid: true,
    ...keyboardAvoidingViewDefaultProps,
    ...props,
  });
};
