import React from "react";
import Svg, { Path } from "react-native-svg";

export const UsersIcon = () => {
  return (
    <Svg width="24" height="24" fill="none" viewBox="0 0 24 24">
      <Path
        fillRule="evenodd"
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
        d="M6.625 9a3.094 3.094 0 100-6.188 3.094 3.094 0 000 6.188z"
        clipRule="evenodd"
      />
      <Path
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
        d="M1.563 15.188a5.063 5.063 0 0110.124 0M11.688 3.312a3.094 3.094 0 11-.004 5.186M12.25 10.25a5.068 5.068 0 016.188 4.938"
      />
    </Svg>
  );
};
