import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";

const DEFAULT_BANNER = require("@/assets/images/cupra_formentor_bg.webp");

interface HomeBannerProps {
  uri: string | null;
}

export function HomeBanner({ uri }: HomeBannerProps) {
  return (
    <View style={styles.container}>
      <Image
        source={uri ? { uri } : DEFAULT_BANNER}
        style={styles.image}
        contentFit="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 200,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
