import { View, Text, FlatList } from "react-native";
import React from "react";
import { CustomText } from "../ui";
import FoodItem from "./food-item";
import { theme } from "@/constants/theme";
import { Category } from "@/services/category/types";
import { useGetMealsByCategory } from "@/hooks/food";

interface FoodListProps {
  selectedCategory: Category | null;
}

const FoodList = ({ selectedCategory }: FoodListProps) => {
  const { data, isLoading, isError } = useGetMealsByCategory(
    selectedCategory?.strCategory || ""
  );
  return (
    <View className="gap-5">
      <View className="flex-row justify-between items-center">
        <CustomText fontSize="lg" fontFamily="semibold">
          Foods
        </CustomText>
        <CustomText fontSize="sm" className="text-orange-600 underline">
          View All ({data?.meals?.length || 0})
        </CustomText>
      </View>
      {isLoading && <CustomText>Loading...</CustomText>}
      <FlatList
        data={data?.meals?.slice(0, 10) || []}
        renderItem={({ item }) => (
          <FoodItem
            category={selectedCategory?.strCategory || ""}
            name={item.strMeal}
            imageUrl={item.strMealThumb}
            id={item.idMeal}
          />
        )}
        keyExtractor={(item) => item.idMeal}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: theme.sizes.spacing.lg,
        }}
      />
    </View>
  );
};

export default FoodList;
