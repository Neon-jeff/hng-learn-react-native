import { View, Text, Pressable } from "react-native";
import React from "react";
import { BackIcon, DownArrowIcon, MenuIcon, ProfileIcon } from "@/assets/icons";
import { CustomText } from "../ui";
import { theme } from "@/constants/theme";
import { router } from "expo-router";

type HeaderVariant = "home" | "detail";

interface SharedHeaderProps {
  variant: HeaderVariant;
  title?: string;
  titleClassName?: string;
}

const SharedHeader = ({
  variant,
  title,
  titleClassName,
}: SharedHeaderProps) => {
  function handleIconClick() {
    if (variant === "home") alert("Welcome to app");
    if (variant === "detail") router.back();
  }
  return (
    <View className="flex-row justify-between items-center">
      <Pressable className="bg-white p-4 rounded-xl" onPress={handleIconClick}>
        {variant === "home" && (
          <MenuIcon strokeWidth={1.5} width={16} height={16} />
        )}
        {variant === "detail" && (
          <BackIcon strokeWidth={1.5} width={16} height={16} />
        )}
      </Pressable>
      {variant === "home" && <DeliveryDetails />}
      {variant === "detail" && (
        <CustomText className={titleClassName}>{title}</CustomText>
      )}
      <ProfileIcon height={48} width={48} />
    </View>
  );
};

function DeliveryDetails() {
  return (
    <View className="items-center">
      <View className="flex-row items-center gap-2">
        <CustomText className="underline">Delivery to</CustomText>
        <DownArrowIcon height={14} width={14} />
      </View>
      <CustomText className="text-green-600">lekki phase 1, Estate</CustomText>
    </View>
  );
}

export default SharedHeader;
