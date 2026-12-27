import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronUp, ChevronDown, RefreshCw } from 'lucide-react-native';
import { useVoyura } from '../context/VoyuraContext';
import { COLORS, HARD_SHADOW } from '../theme/colors';

export default function CapturesScreen() {
  const { mode, stories, addStory, albums } = useVoyura();
  const theme = COLORS[mode];
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const cameraRef = useRef<any>(null);

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync();
      if (photo?.uri) {
        addStory(photo.uri, 'Captured on Voyura');
        setDrawerOpen(true);
      }
    } catch (_) {}
  };

  if (drawerOpen) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]} edges={['top']}>
        <TouchableOpacity
          onPress={() => setDrawerOpen(false)}
          style={[styles.drawerHandleBar, { backgroundColor: theme.surface, borderColor: theme.border }]}
        >
          <ChevronDown color={theme.text} size={20} />
          <Text style={[styles.handleText, { color: theme.text }]}>Pull down for Camera</Text>
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.drawerScroll} showsVerticalScrollIndicator={false}>
          <Text style={[styles.kicker, { color: theme.coral }]}>VOYURA STORIES</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesRow}>
            {stories.map((st) => (
              <View key={st.id} style={[styles.storyCard, { borderColor: theme.turquoise }]}>
                <Image source={{ uri: st.imageUri }} style={styles.storyImg} />
                <View style={styles.storyOverlay}>
                  <Text style={styles.storyAuthor}>{st.author}</Text>
                  <Text style={styles.storyTime}>{st.timeAgo}</Text>
                </View>
              </View>
            ))}
          </ScrollView>

          <Text style={[styles.kicker, { color: theme.turquoise, marginTop: 24 }]}>PREVIOUS TRIP ALBUMS</Text>
          {albums.map((album) => (
            <View key={album.id} style={[styles.albumCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.albumHeader}>
                <Text style={[styles.albumTitle, { color: theme.text }]}>{album.title}</Text>
                <Text style={[styles.albumDate, { color: theme.textMuted }]}>{album.date}</Text>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {album.photos.map((uri, i) => (
                  <Image key={i} source={{ uri }} style={styles.albumPhoto} />
                ))}
              </ScrollView>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (!permission?.granted) {
    return (
      <SafeAreaView style={[styles.permBox, { backgroundColor: theme.bg }]}>
        <Text style={[styles.permTitle, { color: theme.text }]}>Camera access needed</Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={[styles.permBtn, { backgroundColor: theme.coral, borderColor: theme.border }]}
        >
          <Text style={{ color: '#162235', fontWeight: '800' }}>Enable Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setDrawerOpen(true)} style={{ marginTop: 20 }}>
          <Text style={{ color: theme.turquoise, fontWeight: '800' }}>Open Stories & Albums instead ↑</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.cameraWrap}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFillObject} facing={facing} />
      <SafeAreaView style={styles.camTop} edges={['top']}>
        <TouchableOpacity
          onPress={() => setFacing((f) => (f === 'back' ? 'front' : 'back'))}
          style={[styles.camIconBtn, { backgroundColor: 'rgba(22,34,53,0.6)' }]}
        >
          <RefreshCw color="#FFFFFF" size={20} />
        </TouchableOpacity>
      </SafeAreaView>

      <View style={styles.camBottom}>
        <TouchableOpacity onPress={takePhoto} style={styles.shutterOuter}>
          <View style={styles.shutterInner} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setDrawerOpen(true)} style={styles.pullUpBtn}>
          <ChevronUp color="#FFFFFF" size={20} />
          <Text style={styles.pullUpText}>Stories & Albums</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  cameraWrap: { flex: 1, backgroundColor: '#000' },
  camTop: { alignItems: 'flex-end', padding: 18 },
  camIconBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  camBottom: { position: 'absolute', bottom: 28, left: 0, right: 0, alignItems: 'center', gap: 16 },
  shutterOuter: { width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFFFFF' },
  pullUpBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(22,34,53,0.65)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999 },
  pullUpText: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  drawerHandleBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, margin: 16, paddingVertical: 10, borderRadius: 999, borderWidth: 1.5, ...HARD_SHADOW },
  handleText: { fontSize: 12, fontWeight: '800' },
  drawerScroll: { paddingHorizontal: 20, paddingBottom: 40 },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.5, marginBottom: 10 },
  storiesRow: { marginBottom: 8 },
  storyCard: { width: 125, height: 185, borderRadius: 16, borderWidth: 2.5, overflow: 'hidden', marginRight: 12 },
  storyImg: { width: '100%', height: '100%' },
  storyOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 8, backgroundColor: 'rgba(0,0,0,0.45)' },
  storyAuthor: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  storyTime: { color: '#E2E8F0', fontSize: 10, fontWeight: '600' },
  albumCard: { borderRadius: 18, borderWidth: 1.5, padding: 14, marginBottom: 16, ...HARD_SHADOW },
  albumHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  albumTitle: { fontSize: 16, fontWeight: '800' },
  albumDate: { fontSize: 11, fontWeight: '700' },
  albumPhoto: { width: 110, height: 110, borderRadius: 12, marginRight: 10 },
  permBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  permTitle: { fontSize: 20, fontWeight: '800', marginBottom: 16 },
  permBtn: { paddingHorizontal: 22, paddingVertical: 12, borderRadius: 12, borderWidth: 1.5, ...HARD_SHADOW },
});
