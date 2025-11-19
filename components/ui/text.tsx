import { Text, TextStyle } from "react-native";
import React from "react";
import { theme } from "@/constants/theme";
import { FontFamily, FontSize } from "@/constants/types";

interface CustomTextProps {
  children: React.ReactNode;
  style?: TextStyle;
  fontSize?: FontSize;
  fontFamily?: FontFamily;
  color?: string;
}

const CustomText = ({
  style,
  children,
  fontSize = "md",
  fontFamily = "regular",
  color= theme.colors.black
}: CustomTextProps) => {
  return (
    <Text
      style={{
        fontFamily,
        fontSize: theme.sizes.text[fontSize],
        color: color,
        ...style
      }}
    >
      {children}
    </Text>
  );
};

export default CustomText;
