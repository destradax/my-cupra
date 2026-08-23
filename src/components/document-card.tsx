import { colors } from "@/theme/colors";
import type { Document } from "@/types";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, Text } from "react-native";

interface DocumentCardProps {
  document: Document;
  onPress: (document: Document) => void;
}

export function DocumentCard({ document, onPress }: DocumentCardProps) {
  return (
    <Pressable onPress={() => onPress(document)} style={styles.card}>
      <SymbolView
        name="doc.on.doc"
        tintColor={colors.systemBlue}
        style={styles.icon}
      />
      <Text numberOfLines={2} style={styles.title}>
        {document.title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderCurve: "continuous",
    padding: 16,
    alignItems: "center",
    gap: 8,
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
  },
  icon: {
    width: 40,
    height: 40,
  },
  title: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.label,
    textAlign: "center",
  },
});
