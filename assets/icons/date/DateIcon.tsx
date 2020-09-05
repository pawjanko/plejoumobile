import React from "react";
import Svg, { Path } from "react-native-svg";

export const DateIcon = () => {
  return (
    <Svg width="18" height="18" fill="none" viewBox="0 0 20 20">
      <Path
        fillRule="evenodd"
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M1.563 5.313a1.5 1.5 0 011.5-1.5h13.874a1.5 1.5 0 011.5 1.5v11.625a1.5 1.5 0 01-1.5 1.5H3.063a1.5 1.5 0 01-1.5-1.5V5.313z"
        clipRule="evenodd"
      />
      <Path
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M1.563 8.313h16.875M6.063 5.5V1.562M13.938 5.5V1.562M5.219 11.125a.281.281 0 100 .562.281.281 0 000-.562M5.219 15.063a.281.281 0 100 .562.281.281 0 000-.563M10 11.125a.281.281 0 100 .562.281.281 0 000-.562M10 15.063a.281.281 0 100 .562.281.281 0 000-.563M14.781 11.125a.281.281 0 100 .562.281.281 0 000-.562M14.781 15.063a.281.281 0 100 .562.281.281 0 000-.563"
      />
    </Svg>
  );
};
