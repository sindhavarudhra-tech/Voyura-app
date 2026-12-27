import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bookmark } from 'lucide-react-native';
import { useVoyura } from '../context/VoyuraContext';
import { COLORS, HARD_SHADOW } from '../theme/colors';

export default function KeepsakesScreen() {
  const { mode, stories, communityRoutes, toggleSaveRoute } = useVoyura();
  const theme = COLORS[mode];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.kicker, { color: theme.turquoise }]}>KEEPSAKES</Text>
        <Text style={[styles.heading, { color: theme.text }]}>Memories & Routes</Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>Nearby Stories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesRow}>
          {stories.map((st) => (
            <View key={st.id} style={[styles.storyCard, { borderColor: theme.coral }]}>
              <Image source={{ uri: st.imageUri }} style={styles.storyImg} />
              <View style={styles.storyOverlay}>
                <Text style={styles.storyAuthor}>{st.author}</Text>
                <Text style={styles.storyCaption} numberOfLines={1}>{st.caption}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <Text style={[styles.sectionTitle, { color: theme.text, marginTop: 22 }]}>Community Routes</Text>
        {communityRoutes.map((route) => (
          <View key={route.id} style={[styles.routeCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Image source={{ uri: route.cover }} style={styles.routeImg} />
            <View style={styles.routeBody}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.routeTitle, { color: theme.text }]}>{route.title}</Text>
                <Text style={[styles.routeMeta, { color: theme.textMuted }]}>
                  {route.author} • {route.stopsCount} stops • {route.duration}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => toggleSaveRoute(route.id)}
                style={[
                  styles.saveBtn,
                  { backgroundColor: route.saved ? theme.turquoise : theme.bg, borderColor: theme.border },
                ]}
              >
                <Bookmark color={route.saved ? '#162235' : theme.text} size={18} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  heading: { fontSize: 30, fontWeight: '800', marginTop: 4, marginBottom: 18 },
  sectionTitle: { fontSize: 17, fontWeight: '800', marginBottom: 12 },
  storiesRow: { marginBottom: 8 },
  storyCard: { width: 135, height: 190, borderRadius: 16, borderWidth: 2, overflow: 'hidden', marginRight: 12 },
  storyImg: { width: '100%', height: '100%' },
  storyOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 10, backgroundColor: 'rgba(0,0,0,0.48)' },
  storyAuthor: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  storyCaption: { color: '#E2E8F0', fontSize: 10, fontWeight: '600' },
  routeCard: { borderRadius: 18, borderWidth: 1.5, overflow: 'hidden', marginBottom: 16, ...HARD_SHADOW },
  routeImg: { width: '100%', height: 140 },
  routeBody: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 },
  routeTitle: { fontSize: 16, fontWeight: '800' },
  routeMeta: { fontSize: 12, fontWeight: '600', marginTop: 3 },
  saveBtn: { width: 40, height: 40, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
