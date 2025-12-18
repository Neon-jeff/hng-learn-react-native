import { View, Text, Image, Pressable } from "react-native";
import React from "react";
import { CustomText } from "../ui";
import { HeartIcon } from "@/assets/icons";
import { theme } from "@/constants/theme";

interface FoodItemProps {
  name: string;
  imageUrl: string;
  id: string;
  category: string;
}
const FoodItem = ({ name, imageUrl, id, category }: FoodItemProps) => {
  return (
    <View className="bg-white p-4 rounded-2xl gap-4 justify-between" style={{
        width:theme.sizes.screen.width * .6
    }}>
      <Image
        source={{ uri: imageUrl }}
        style={{ width: '100%', height: 100, borderRadius: 10 }}
      />
      <View className="self-start gap-1">
        <CustomText fontSize="xs" className="text-green-700 self-start bg-green-50 p-1 px-2 rounded-md">
          {category}
        </CustomText>
        <CustomText fontSize="md" className=" " fontFamily="semibold">
          {name}
        </CustomText>
      </View>
      <View className="flex-row justify-between items-center gap-2">
        <Pressable className="p-2  border border-gray-200 rounded-lg">
          <HeartIcon stroke={theme.colors.gray[500]} height={16} width={16} />
        </Pressable>
        <Pressable className="bg-black p-2 h-full rounded-lg px-5 flex-1 items-center">
          <CustomText
            fontSize="sm"
            fontFamily="semibold"
            className="text-white"
          >
            View Details
          </CustomText>
        </Pressable>
      </View>
    </View>
  );
};

export default FoodItem;
