import { View, Text, Image, Pressable } from "react-native";
import React from "react";
import { CustomText } from "../ui";
import { cn } from "@/lib/utils";

interface CategoryItemProps {
  name: string;
  imageUrl: string;
  id: string;
  selected: boolean;
  onPress: () => void;
}

const CategoryItem = ({
  name,
  imageUrl,
  id,
  onPress,
  selected,
}: CategoryItemProps) => {
  return (
    <Pressable
      onPress={onPress}
      className={cn(
        "border self-start border-gray-200 p-2 rounded-2xl",
        selected && "border-green-600"
      )}
    >
      <View
        className={cn(
          "bg-gray-100 items-center p-2 gap-1 rounded-xl",
          selected && "bg-green-50"
        )}
      >
        <View className="size-10 rounded-full overflow-hidden">
          <Image
            source={{ uri: imageUrl }}
            style={{
              height: "100%",
              width: "100%",
            }}
          />
        </View>
        <CustomText className="text-center" fontSize="xs">
          {name}
        </CustomText>
      </View>
    </Pressable>
  );
};

export default CategoryItem;
