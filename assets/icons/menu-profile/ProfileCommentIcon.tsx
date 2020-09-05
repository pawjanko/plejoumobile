import React from "react";
import Svg, { Path } from "react-native-svg";

export const ProfileCommentIcon = () => {
  return (
    <Svg width="32" height="32" fill="none" viewBox="0 0 24 22">
      <Path
        fillRule="evenodd"
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M11 11.313a4.812 4.812 0 100-9.625 4.812 4.812 0 000 9.624z"
        clipRule="evenodd"
      />
      <Path
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M2.063 22.313a8.938 8.938 0 0117.875 0"
      />
    </Svg>
  );
};
