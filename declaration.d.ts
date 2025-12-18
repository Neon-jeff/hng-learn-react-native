import { ImageSourcePropType } from "react-native";

declare module '*.png' {
  const content: ImageSourcePropType;
  export default content;
}

declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  
  export default function ({
    ...props
  }: SvgProps): React.JSX.Element;
}
