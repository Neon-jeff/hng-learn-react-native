import { View, Text } from "react-native";
import React, { useEffect } from "react";
import { SharedHeader } from "@/components/shared";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Categories, FoodList } from "@/components/home";
import { Category } from "@/services/category/types";

const HomeScreen = () => {
  const { top } = useSafeAreaInsets();
  const [selectedCategory,setSelectedCategory] = React.useState<Category | null>(null)
  return (
    <View
      className="px-5 gap-10"
      style={{
        paddingTop: top,
      }}
    >
      <SharedHeader variant="home" />
      <Categories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
      <FoodList selectedCategory={selectedCategory}/>
    </View>
  );
};

export default HomeScreen;
