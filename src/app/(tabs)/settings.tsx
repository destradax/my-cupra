import { UpdateBannerImageButton } from "@/components/update-banner-image-button";
import { UpdateProfilePictureButton } from "@/components/update-profile-picture-button";
import { colors } from "@/theme/colors";
import { StyleSheet, Text, View } from "react-native";

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.largeTitle}>Settings</Text>

      <View style={styles.section}>
        <UpdateBannerImageButton />
        <UpdateProfilePictureButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondarySystemBackground,
  },
  largeTitle: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.label,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  section: {
    backgroundColor: colors.systemBackground,
    marginTop: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.separator,
  },
});
