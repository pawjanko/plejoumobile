import React from "react";
import Svg, { Path } from "react-native-svg";

export const LocationIcon = () => {
  return (
    <Svg width="18" height="18" fill="none" viewBox="0 0 18 20">
      <Path
        fillRule="evenodd"
        stroke="#5B93FF"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M9 10a2.813 2.813 0 100-5.625A2.813 2.813 0 009 10z"
        clipRule="evenodd"
      />
      <Path
        fillRule="evenodd"
        stroke="#5B93FF"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M9 1.563a5.625 5.625 0 015.625 5.625c0 2.555-3.806 8.962-5.156 10.998a.562.562 0 01-.938 0C7.181 16.15 3.375 9.743 3.375 7.188A5.625 5.625 0 019 1.563z"
        clipRule="evenodd"
      />
    </Svg>
  );
};
