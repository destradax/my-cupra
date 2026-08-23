import { DEFAULT_DOCUMENTS } from '@/default-documents';
import { useStorage } from '@/hooks/use-storage';
import { colors } from '@/theme/colors';
import { STORAGE_KEYS, type Document } from '@/types';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function DocumentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [documents] = useStorage<Document[]>(STORAGE_KEYS.documents, DEFAULT_DOCUMENTS);
  const document = documents.find(doc => doc.id === id);

  if (!document) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Document not found</Text>
      </View>
    );
  }

  return Platform.OS === 'web' ? (
    <View style={styles.container}>
      <iframe src={document.uri} height={'100%'} width={'100%'} />
    </View>
  ) : (
    <View style={styles.container}>
      <WebView
        style={styles.webView}
        source={{ uri: document.uri, allowingReadAccessToURL: document.uri }}
        originWhitelist={['*']}
        startInLoadingState
        renderLoading={() => <ActivityIndicator style={styles.loading} color={colors.copper} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.systemBackground
  },
  webView: {
    flex: 1
  },
  loading: {
    ...StyleSheet.absoluteFill
  },
  error: {
    alignSelf: 'center',
    marginTop: 48,
    fontSize: 16,
    fontWeight: '500',
    color: colors.label
  }
});
