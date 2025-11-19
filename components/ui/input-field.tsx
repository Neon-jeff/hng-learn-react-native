import { StyleSheet, TextInput, View } from "react-native";
import React from "react";
import CustomText from "./text";
import { theme } from "@/constants/theme";

interface InputProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  label: string;
  multiline?: boolean;
}

const InputField = ({
  placeholder = "Enter a text ...",
  value,
  onChangeText,
  label,
  multiline = false,
}: InputProps) => {
  return (
    <View style={styles.container}>
      <CustomText fontSize="lg" fontFamily="medium" color={theme.colors.gray[500]}>{label}</CustomText>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        style={[styles.input, multiline && { height: 128}]}
        autoCapitalize="sentences"
        autoCorrect
        inputMode="decimal"
        cursorColor={"#000"}
      />
    </View>
  );
};

export default InputField;

const styles = StyleSheet.create({
  container: {
    gap: theme.sizes.spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.gray[50],
    borderRadius: 18,
    padding: theme.sizes.spacing.md,
    height: 64,
    fontFamily: 'regular',
    fontSize: theme.sizes.text.lg,
    flexGrow:1,
    flexShrink:1,
  },
});
