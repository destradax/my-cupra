import { DocumentCard } from "@/components/document-card";
import { HomeBanner } from "@/components/home-banner";
import { HomeProfilePicture } from "@/components/home-profile-picture";
import { DEFAULT_DOCUMENTS } from "@/default-documents";
import { useStorage } from "@/hooks/use-storage";
import { STORAGE_KEYS, type Document } from "@/types";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

export default function HomeScreen() {
  const [documents] = useStorage<Document[]>(
    STORAGE_KEYS.documents,
    DEFAULT_DOCUMENTS,
  );
  const [bannerUri] = useStorage<string | null>(STORAGE_KEYS.bannerUri, null);
  const [profileUri] = useStorage<string | null>(
    STORAGE_KEYS.profilePictureUri,
    null,
  );

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic">
      <HomeBanner uri={bannerUri} />

      <View style={styles.profileContainer}>
        <HomeProfilePicture uri={profileUri} />
      </View>

      <View style={styles.grid}>
        {documents.map((doc) => (
          <View key={doc.id} style={styles.gridItem}>
            <Link href={`/document/${doc.id}`} asChild>
              <View>
                <DocumentCard document={doc} onPress={() => {}} />
              </View>
            </Link>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  profileContainer: {
    alignItems: "center",
    marginTop: -48,
  },
  grid: {
    flexDirection: "column",
    gap: 12,
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  gridItem: {
    width: "100%",
  },
});
