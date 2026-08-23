export interface Document {
  id: string;
  title: string;
  uri: string;
}

export const STORAGE_KEYS = {
  documents: "documents",
  bannerUri: "bannerUri",
  profilePictureUri: "profilePictureUri",
} as const;
