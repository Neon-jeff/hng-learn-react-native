import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Pressable,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const LogoImage = require("@/assets/images/logo.png");

const HomeScreen = () => {
  //  View
  //  Text
  //  Pressable
  //  TouchableOpacity
  //  Image
  //  ScrollView
  //  SafeAreaView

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
  // RCTView,

  return (
    <SafeAreaView style={styles.container}>
      <Image source={LogoImage} style={styles.logo} />
      <Image
        source={{
          uri: "https://images.pexels.com/photos/31995481/pexels-photo-31995481.jpeg",
        }}
        style={styles.image}
      />
      <View style={styles.textContainer}>
        <Text style={styles.largeText}>All your favorites</Text>
        <Text style={styles.smallText}>
          Get all your loved foods in one once place, you just place the orer we
          do the rest
        </Text>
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
          style={styles.button}
          activeOpacity={0.5}
          onPress={() => handlePress("next")}
        >
          <Text style={styles.buttonText}>NEXT</Text>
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
  },
  logo: {
    width: 120,
    height: 30,
    resizeMode: "contain",
  },
  image: {
    width: 350,
    height: 300,
    resizeMode: "cover",
    borderRadius: 20,
  },
  largeText: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  smallText: {
    color: "#646982",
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
});

export default HomeScreen;
