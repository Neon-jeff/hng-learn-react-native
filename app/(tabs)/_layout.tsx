import React from "react";
import { Tabs } from "expo-router";
import { theme } from "@/constants/theme";
import {
  CartIcon,
  HeartIcon,
  HomeIcon,
  NotificationIcon,
  SearchIcon,
} from "@/assets/icons";
import { SvgProps } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const TabsLayout = () => {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        sceneStyle: {
          backgroundColor: theme.colors.background,
        },
        headerShown: false,
        tabBarStyle: {
          width: "100%",
          borderTopWidth: 0,
          elevation: 0,
          paddingTop: theme.sizes.spacing.lg,
          paddingBottom: bottom,
        },
        tabBarIconStyle: {
          flex: 1,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="home" Icon={HomeIcon} focused={focused} />
          ),
          tabBarShowLabel: false,
          tabBarIconStyle: {
            flex: 1,
          },
          tabBarItemStyle: {
            width: "100%",
          },
        }}
      />
      <Tabs.Screen
        name="favorite"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="favorite" Icon={HeartIcon} focused={focused} />
          ),
          tabBarShowLabel: false,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name="search"
              Icon={SearchIcon}
              focused={focused}
              isSearch
            />
          ),
          tabBarShowLabel: false,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name="notifications"
              Icon={NotificationIcon}
              focused={focused}
            />
          ),
          tabBarShowLabel: false,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="cart" Icon={CartIcon} focused={focused} />
          ),
          tabBarShowLabel: false,
        }}
      />
    </Tabs>
  );
};

interface TabIconProps {
  name: string;
  Icon: React.FC<SvgProps>;
  focused: boolean;
  isSearch?: boolean;
}

function TabIcon({ name, Icon, focused, isSearch }: TabIconProps) {
  const { sizes } = theme;
  const itemWidth = sizes.screen.width / 7;
  const scaleSize = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: withTiming(scaleSize.value, { duration: 500 }),
      },
    ],
  }));

  return (
    <Animated.View
      className={`items-center justify-center gap-2 ${
        isSearch && "bg-orange-600 rounded-full mb-6"
      }`}
      style={[
        {
          width: itemWidth,
          height: isSearch ? itemWidth : "auto",
          transitionProperty: ["transform"],
          transitionDuration: "5s",
          transform: [{ scale: (focused && !isSearch) ? 1.2 : 1 }],
        },
      ]}
    >
      <Icon
        height={24}
        width={24}
        fill={focused ? theme.colors.main : "transparent"}
        strokeWidth={1.5}
        stroke={
          focused && !isSearch ? theme.colors.white : theme.colors.gray[300]
        }
      />
    </Animated.View>
  );
}

export default TabsLayout;
