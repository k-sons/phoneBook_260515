import { NanumPenScript_400Regular, useFonts } from "@expo-google-fonts/nanum-pen-script";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  ImageStyle,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  useWindowDimensions,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

const TABLET_BREAKPOINT = 768;

const colors = {
  pageBg: "#EDE7F4",
  cardBg: "#FFFFFF",
  teal: "#39B8AE",
  purpleButton: "#A896E8",
  lavenderBox: "#E8E0FA",
  label: "#3D3550",
  border: "#5C4F6E",
};

type Contact = {
  id: string;
  name: string;
  phone: string;
  photoUri: string | null;
};

function nextId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

const fontPen: TextStyle = {
  fontFamily: "NanumPenScript_400Regular",
};

const imgFill: ImageStyle = { width: "100%", height: "100%" };

function ContactCard({
  contact,
  minWidthPct,
}: {
  contact: Contact;
  minWidthPct: `${number}%` | undefined;
}) {
  const cardLayout: ViewStyle | undefined =
    minWidthPct != null ? { flex: 1, minWidth: minWidthPct } : undefined;

  return (
    <View style={[styles.cardOuter, cardLayout]}>
      <View style={styles.cardPhotoWrap}>
        {contact.photoUri ? (
          <Image source={{ uri: contact.photoUri }} style={imgFill} />
        ) : (
          <Text style={styles.cardEmoji} allowFontScaling={false}>
            😀
          </Text>
        )}
      </View>
      <View style={styles.cardInfo}>
        <Text style={[styles.cardName, fontPen]} numberOfLines={1}>
          {contact.name}
        </Text>
        <Text style={styles.cardPhone} numberOfLines={1}>
          {contact.phone}
        </Text>
      </View>
    </View>
  );
}

export default function Index() {
  const { width } = useWindowDimensions();
  const isTablet = width >= TABLET_BREAKPOINT;

  const [fontsLoaded] = useFonts({
    NanumPenScript_400Regular,
  });

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [draftName, setDraftName] = useState("");
  const [draftPhone, setDraftPhone] = useState("");
  const [draftPhotoUri, setDraftPhotoUri] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((c) => c.name.toLowerCase().includes(q));
  }, [contacts, searchQuery]);

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(
        "권한 필요",
        "프로필 사진을 선택하려면 사진 라이브러리 접근을 허용해 주세요."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });

    if (!result.canceled && result.assets[0]) {
      setDraftPhotoUri(result.assets[0].uri);
    }
  };

  const submitContact = () => {
    const name = draftName.trim();
    const phone = draftPhone.trim();

    if (!name) {
      Alert.alert("입력 확인", "이름을 입력해 주세요.");
      return;
    }
    if (!phone) {
      Alert.alert("입력 확인", "전화번호를 입력해 주세요.");
      return;
    }

    const duplicate = contacts.some((c) => c.phone.trim() === phone);
    if (duplicate) {
      Alert.alert("중복 번호", "같은 전화번호가 이미 있습니다.");
      return;
    }

    setContacts((prev) => [
      { id: nextId(), name, phone, photoUri: draftPhotoUri },
      ...prev,
    ]);
    setDraftName("");
    setDraftPhone("");
    setDraftPhotoUri(null);
    setSearchQuery("");
  };

  const dismissKeyboard = () => Keyboard.dismiss();

  const cardBasis = isTablet ? ("48%" as const) : ("100%" as const);

  if (!fontsLoaded) {
    return <View style={styles.boot} />;
  }

  const formSection = (
    <View style={[styles.sketchPanel, isTablet ? styles.formSideColumn : styles.blockFull]}>
      <Text style={[styles.label, fontPen]}>프로필 사진</Text>
      <View style={styles.photoRow}>
        <View style={styles.photoPreview}>
          {draftPhotoUri ? (
            <Image source={{ uri: draftPhotoUri }} style={imgFill} />
          ) : (
            <Text style={styles.photoEmoji} allowFontScaling={false}>
              😀
            </Text>
          )}
        </View>
        <Pressable
          onPress={pickImage}
          style={({ pressed }) =>
            [styles.tealBtn, pressed && styles.pressed] as ViewStyle[]
          }
        >
          <Text style={[styles.tealBtnText, fontPen]}>사진 선택</Text>
        </Pressable>
      </View>

      <Text style={[styles.label, fontPen]}>이름</Text>
      <TextInput
        value={draftName}
        onChangeText={setDraftName}
        placeholder="이름을 입력해주세요"
        placeholderTextColor={colors.label + "66"}
        style={styles.input}
      />

      <Text style={[styles.label, fontPen]}>전화번호</Text>
      <TextInput
        value={draftPhone}
        onChangeText={setDraftPhone}
        placeholder="전화번호를 입력해 주세요"
        placeholderTextColor={colors.label + "66"}
        keyboardType="phone-pad"
        style={styles.input}
      />

      <Pressable
        onPress={submitContact}
        style={({ pressed }) =>
          [styles.addBtn, pressed && styles.pressed] as ViewStyle[]
        }
      >
        <Text style={[styles.addBtnText, fontPen]}>추가하기</Text>
      </Pressable>
    </View>
  );

  const listSection = (
    <View
      style={[
        styles.sketchPanel,
        isTablet ? styles.listMainColumn : styles.blockFull,
      ]}
    >
      <View style={styles.searchRow}>
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="이름을 입력해주세요"
          placeholderTextColor={colors.label + "66"}
          style={[styles.input, styles.searchInput]}
          returnKeyType="search"
          onSubmitEditing={dismissKeyboard}
        />
        <Pressable
          onPress={dismissKeyboard}
          style={({ pressed }) =>
            [styles.searchBtn, pressed && styles.pressed] as ViewStyle[]
          }
        >
          <Text style={[styles.searchBtnText, fontPen]}>검색하기</Text>
        </Pressable>
      </View>

      <View style={styles.totalRow}>
        <Text style={[styles.totalText, fontPen]}>
          <Text style={styles.totalStrong}>총 인원: </Text>
          {contacts.length} 명
        </Text>
      </View>

      <View style={styles.cardGrid}>
        {filteredContacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} minWidthPct={cardBasis} />
        ))}
      </View>

      {filteredContacts.length === 0 && contacts.length > 0 && (
        <Text style={[styles.emptyHint, fontPen]}>검색 결과가 없습니다.</Text>
      )}
      {contacts.length === 0 && (
        <Text style={[styles.emptyHint, fontPen]}>연락처를 추가해 보세요.</Text>
      )}
    </View>
  );

  const body =
    isTablet ? (
      <View style={styles.twoCol}>{formSection}{listSection}</View>
    ) : (
      <View style={styles.oneCol}>{formSection}{listSection}</View>
    );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollInner}
          style={styles.flex}
          onScrollBeginDrag={Keyboard.dismiss}
        >
          <Text style={[styles.title, fontPen]}>Phone Book</Text>
          {body}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const sketchShadow = Platform.select({
  ios: {
    shadowColor: "#2a2540",
    shadowOffset: { width: 3, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 0,
  },
  android: { elevation: 5 },
  default: {},
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  boot: { flex: 1, backgroundColor: colors.pageBg },
  safe: { flex: 1, backgroundColor: colors.pageBg },
  scrollInner: {
    paddingHorizontal: 16,
    paddingBottom: 28,
    flexGrow: 1,
    maxWidth: 1200,
    width: "100%",
    alignSelf: "center",
  },
  title: {
    textAlign: "center",
    fontSize: 40,
    color: colors.label,
    marginTop: 12,
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  twoCol: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },
  oneCol: { gap: 16 },
  blockFull: { alignSelf: "stretch", width: "100%" },
  formSideColumn: { width: 320, flexShrink: 0 },
  listMainColumn: { flex: 1, minWidth: 0, flexGrow: 1, minHeight: 200 },
  sketchPanel: {
    backgroundColor: colors.cardBg,
    borderRadius: 22,
    borderWidth: 3,
    borderColor: colors.border,
    padding: 18,
    ...sketchShadow,
  },

  label: {
    fontSize: 21,
    color: colors.label,
    marginBottom: 8,
  },
  photoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  photoPreview: {
    width: 88,
    height: 88,
    borderRadius: 16,
    backgroundColor: colors.lavenderBox,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  photoEmoji: { fontSize: 42 },
  tealBtn: {
    backgroundColor: colors.teal,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
  },
  tealBtnText: { fontSize: 20, color: "#fff", textAlign: "center" },
  input: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === "ios" ? 12 : 8,
    fontSize: 16,
    color: colors.label,
    marginBottom: 14,
    backgroundColor: "#FAFAFF",
  },
  addBtn: {
    marginTop: 8,
    backgroundColor: colors.teal,
    borderRadius: 18,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
  },
  addBtnText: {
    fontSize: 26,
    color: "#fff",
  },
  searchRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    minWidth: 160,
    marginBottom: 0,
  },
  searchBtn: {
    backgroundColor: colors.purpleButton,
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
  },
  searchBtnText: {
    fontSize: 21,
    color: "#fff",
  },
  totalRow: { alignItems: "flex-end", marginBottom: 14 },
  totalText: {
    fontSize: 21,
    color: colors.label,
  },
  totalStrong: { fontWeight: "600" },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  cardOuter: {
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: "#F9F7FF",
    padding: 10,
    alignItems: "center",
    maxWidth: "100%",
    ...Platform.select({
      ios: {
        shadowColor: "#222",
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 0,
      },
      android: { elevation: 2 },
      default: {},
    }),
  },
  cardPhotoWrap: {
    width: "100%",
    aspectRatio: 1,
    maxWidth: 120,
    borderRadius: 14,
    backgroundColor: colors.lavenderBox,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginBottom: 8,
  },
  cardEmoji: { fontSize: 42 },
  cardInfo: {
    alignItems: "center",
    width: "100%",
  },
  cardName: { fontSize: 22, color: colors.label },
  cardPhone: { fontSize: 15, color: colors.label, marginTop: 2 },
  emptyHint: {
    textAlign: "center",
    fontSize: 22,
    color: colors.label,
    opacity: 0.7,
    paddingVertical: 24,
    width: "100%",
  },
  pressed: { opacity: 0.88 },
});
