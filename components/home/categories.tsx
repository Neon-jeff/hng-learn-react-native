import { View, Text, FlatList } from "react-native";
import React from "react";
import { CustomText } from "../ui";
import CategoryItem from "./category-item";
import { theme } from "@/constants/theme";
import { useGetCatogories } from "@/hooks/category";
import { Category as CategoryType } from "@/services/category/types";

interface CategoryProps {
  selectedCategory: CategoryType | null;
  onSelectCategory: (category: CategoryType) => void;
}

const Category = ({ selectedCategory, onSelectCategory }: CategoryProps) => {
  const { data, isLoading, isError } = useGetCatogories();

  return (
    <View className="gap-10">
      <CustomText fontSize="2xl" fontFamily="bold">
        Enjoy Delicious food
      </CustomText>
      {isLoading && <Text>Loading...</Text>}
      {!isLoading && (
        <FlatList
          data={data?.categories || []}
          renderItem={({ item }) => (
            <CategoryItem
              name={item.strCategory}
              imageUrl={item.strCategoryThumb}
              id={item.idCategory}
              selected={item.idCategory === selectedCategory?.idCategory}
              onPress={() => onSelectCategory(item)}
            />
          )}
          keyExtractor={(item) => item.idCategory}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: theme.sizes.spacing.lg,
          }}
        />
      )}
    </View>
  );
};

export default Category;
