import { useStorage } from "@/hooks/use-storage";
import { colors } from "@/theme/colors";
import { STORAGE_KEYS } from "@/types";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export function UpdateProfilePictureButton() {
  const [, setProfileUri] = useStorage<string | null>(
    STORAGE_KEYS.profilePictureUri,
    null,
  );
  const [pendingUri, setPendingUri] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  async function handlePress() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPendingUri(result.assets[0].uri);
      setModalVisible(true);
    }
  }

  function handleConfirm() {
    if (pendingUri) {
      setProfileUri(pendingUri);
    }
    setPendingUri(null);
    setModalVisible(false);
  }

  function handleCancel() {
    setPendingUri(null);
    setModalVisible(false);
  }

  return (
    <>
      <Pressable style={styles.row} onPress={handlePress}>
        <Text style={styles.rowLabel}>Profile Picture</Text>
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCancel}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {pendingUri && (
              <Image
                source={{ uri: pendingUri }}
                style={styles.preview}
                contentFit="cover"
              />
            )}
            <View style={styles.modalButtons}>
              <Pressable style={styles.button} onPress={handleCancel}>
                <Text style={styles.buttonCancel}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.buttonConfirm]}
                onPress={handleConfirm}
              >
                <Text style={styles.buttonConfirmText}>Use Image</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  rowLabel: {
    fontSize: 17,
    color: colors.label,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    backgroundColor: colors.systemBackground,
    borderRadius: 12,
    overflow: "hidden",
  },
  preview: {
    width: "100%",
    aspectRatio: 1,
  },
  modalButtons: {
    flexDirection: "row",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.separator,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonCancel: {
    fontSize: 17,
    color: colors.systemBlue,
  },
  buttonConfirm: {
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderColor: colors.separator,
  },
  buttonConfirmText: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.systemBlue,
  },
});
