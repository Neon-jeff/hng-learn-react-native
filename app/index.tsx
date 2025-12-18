import { HomeIcon } from "@/assets/icons";
import { CustomText } from "@/components/ui";
import { sizes } from "@/constants/sizes";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LogoImage = require("@/assets/images/logo.png");

const HomeScreen = () => {
  // TextInput
  // Activity
  const { width, height } = sizes.screen;
  function handlePress(type: "next" | "skip") {
    switch (type) {
      case "next":
        alert("Yayy, you clicked the next button");
        break;
      case "skip":
        alert("Yayy, you clicked the skip button");
        break;
    }
  }
  function navigateToTodoList() {
    router.push("/(tabs)/home");
  }

  return (
    <SafeAreaView style={styles.container}>
      <Image source={LogoImage} style={styles.logo} />
      <Image
        source={{
          uri: "https://images.pexels.com/photos/31995481/pexels-photo-31995481.jpeg",
        }}
        style={[
          styles.image,
          {
            height,
            position: "absolute",
            width,
          },
        ]}
      />
      <View style={styles.overLay} />
      <View style={styles.textContainer}>
        <CustomText
          fontSize="3xl"
          fontFamily="extrabold"
          style={{ color: "#fff" }}
        >
          {" "}
          All your favorites
        </CustomText>
        <CustomText>
          Get all your loved foods in one once place, you just place the orer we
          do the rest
        </CustomText>
        <View style={styles.indicatorContainer}>
          {[...Array(4).keys()].map((_, index) => (
            <View
              key={index}
              style={{
                backgroundColor: index === 0 ? "#FF7622" : "#FFE1CE",
                height: 10,
                width: 10,
                borderRadius: 100,
              }}
            />
          ))}
        </View>
      </View>
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          className="bg-red-400 p-4 rounded-full w-full items-center"
          activeOpacity={0.5}
          onPress={navigateToTodoList}
        >
          <Text style={styles.buttonText}>OPEN TODO APP</Text>
        </TouchableOpacity>
        <Pressable onPress={() => handlePress("skip")}>
          <Text>Skip</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
    // paddingTop:50,
    padding: 20,
    alignItems: "center",
    gap: 40,
    justifyContent: "center",
  },
  logo: {
    width: 120,
    height: 30,
    resizeMode: "contain",
    zIndex: 100,
  },
  image: {
    width: 350,
    height: 300,
    resizeMode: "cover",
    borderRadius: 20,
  },
  largeText: {
    fontSize: 24,
    textAlign: "center",
    fontFamily: "extrabold",
    color: "white",
  },
  smallText: {
    color: "lightgray",
    fontSize: 16,
    textAlign: "center",
  },
  textContainer: {
    gap: 24,
    alignItems: "center",
  },
  indicatorContainer: {
    flexDirection: "row",
    gap: 8,
    marginTop: 20,
  },
  button: {
    backgroundColor: "#FF7622",
    width: "90%",
    height: 62,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  bottomContainer: {
    width: "100%",
    gap: 20,
    alignItems: "center",
    position: "absolute",
    bottom: 60,
  },
  buttonText: {
    color: "#fff",
  },
  overLay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "black",
    opacity: 0.7,
  },
});

export default HomeScreen;
