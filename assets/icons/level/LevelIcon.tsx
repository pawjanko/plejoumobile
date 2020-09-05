import React from "react";
import Svg, { Path } from "react-native-svg";

export const LevelIcon = () => {
  return (
    <Svg width="18" height="18" fill="none" viewBox="0 0 18 20">
      <Path
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M12.634 11.667a3.253 3.253 0 01-3.115 3.375"
      />
      <Path
        fillRule="evenodd"
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M9 18.417c-3.461 0-6.75-2.519-6.75-5.625a5.743 5.743 0 013.705-5.466.281.281 0 01.386.287 3.61 3.61 0 001.234 3.212.562.562 0 00.744-.016c.99-.912 3.418-3.927-.917-8.757a.281.281 0 01.243-.467c4.07.5 8.105 5.093 8.105 9.52 0 3.75-2.25 7.312-6.75 7.312z"
        clipRule="evenodd"
      />
    </Svg>
  );
};
