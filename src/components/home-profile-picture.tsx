import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { colors } from "@/theme/colors";

const defaultProfile = require("@/assets/cupra_logo.png");

interface HomeProfilePictureProps {
  uri: string | null;
}

export function HomeProfilePicture({ uri }: HomeProfilePictureProps) {
  return (
    <View style={styles.container}>
      <Image
        source={uri ? { uri } : defaultProfile}
        style={styles.image}
        contentFit="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.systemGray5,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: colors.white,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
