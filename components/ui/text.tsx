import { Text, TextStyle } from "react-native";
import React from "react";
import { theme } from "@/constants/theme";
import { FontFamily, FontSize } from "@/constants/types";

interface CustomTextProps {
  children: React.ReactNode;
  style?: TextStyle;
  fontSize?: FontSize;
  fontFamily?: FontFamily;
}

const CustomText = ({
  style,
  children,
  fontSize = "md",
  fontFamily = "regular",
}: CustomTextProps) => {
  return (
    <Text
      style={{
        fontFamily,
        fontSize: theme.sizes.text[fontSize],
        ...style,
        color:'#fff'
      }}
    >
      {children}
    </Text>
  );
};

export default CustomText;
