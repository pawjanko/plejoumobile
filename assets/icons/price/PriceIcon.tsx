import React from "react";
import Svg, { Path } from "react-native-svg";

export const PriceIcon = () => {
  return (
    <Svg width="18" height="18" fill="none" viewBox="0 0 18 20">
      <Path
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M10.18 10.563H8.657a1.006 1.006 0 00-.375 1.94l1.548.62a1.006 1.006 0 01-.375 1.94H7.93M9.056 10.563V10M9.056 15.625v-.563M5.118 7.188h7.875M11.723 4.777L12.8 2.62a.562.562 0 00-.755-.755l-1.425.711a.562.562 0 01-.719-.19l-.377-.573a.563.563 0 00-.936 0l-.382.572a.562.562 0 01-.719.191l-1.423-.71a.563.563 0 00-.755.754l1.058 2.115"
      />
      <Path
        stroke="#8A93B0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        d="M5.428 8.875l-2.07 2.4a4.449 4.449 0 003.525 7.162h4.342a4.449 4.449 0 003.525-7.162l-2.07-2.4"
      />
    </Svg>
  );
};
