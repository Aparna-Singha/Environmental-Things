import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Svg, { Path } from "react-native-svg";

const { width } = Dimensions.get("window");

export default function CurvedBar() {
  return (
    <View style={styles.container}>
      <Svg width={width} height={90} fill="none">
        <Path
          d={`
            M0 0 
            H${width} 
            V40
            C${width * 0.75} 90, ${width * 0.25} 90, 0 40
            Z
          `}
          fill="white"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
  },
});