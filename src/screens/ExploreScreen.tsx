import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Image, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Plus } from 'lucide-react-native';
import { useVoyura } from '../context/VoyuraContext';
import { COLORS, HARD_SHADOW } from '../theme/colors';

const CATEGORIES = ['All', 'Café', 'Activity', 'Event'];
const NEARBY = [
  { id: 'n1', title: 'Rösterei Altstadt', cat: 'Café', meta: '0.4 km away • Espresso & pastry', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80' },
  { id: 'n2', title: 'Havel Boat Rental', cat: 'Activity', meta: '1.1 km away • 1h kayak / paddle', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80' },
  { id: 'n3', title: 'Winter Night Market', cat: 'Event', meta: 'Tonight • 17:00 – 21:00', img: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=700&q=80' },
];

export default function ExploreScreen() {
  const { mode, days, addStopToDay } = useVoyura();
  const theme = COLORS[mode];

  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [picked, setPicked] = useState<typeof NEARBY[0] | null>(null);
  const [targetDay, setTargetDay] = useState(1);
  const [targetTime, setTargetTime] = useState('15:00');

  const filtered = NEARBY.filter((item) => {
    const matchQ = item.title.toLowerCase().includes(query.toLowerCase());
    const matchC = cat === 'All' || item.cat === cat;
    return matchQ && matchC;
  });

  const confirmAdd = () => {
    if (!picked) return;
    addStopToDay(targetDay, {
      title: picked.title,
      time: targetTime.trim() || '15:00',
      note: `${picked.cat} • Added from Explore`,
    });
    setPicked(null);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.kicker, { color: theme.coral }]}>EXPLORE NEARBY</Text>
        <Text style={[styles.heading, { color: theme.text }]}>Brandenburg picks</Text>

        <View style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Search color={theme.textMuted} size={18} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cafés, activities, events..."
            placeholderTextColor={theme.textMuted}
            style={[styles.input, { color: theme.text }]}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
          {CATEGORIES.map((c) => {
            const active = cat === c;
            return (
              <TouchableOpacity
                key={c}
                onPress={() => setCat(c)}
                style={[styles.catPill, { backgroundColor: active ? theme.turquoise : theme.surface, borderColor: theme.border }]}
              >
                <Text style={[styles.catText, { color: active ? '#162235' : theme.text }]}>{c}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {filtered.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Image source={{ uri: item.img }} style={styles.cardImg} />
            <View style={styles.cardBody}>
              <Text style={[styles.cardCat, { color: theme.coral }]}>{item.cat.toUpperCase()}</Text>
              <Text style={[styles.cardTitle, { color: theme.text }]}>{item.title}</Text>
              <Text style={[styles.cardMeta, { color: theme.textMuted }]}>{item.meta}</Text>
              <TouchableOpacity
                onPress={() => setPicked(item)}
                style={[styles.addBtn, { backgroundColor: theme.coral, borderColor: theme.border }]}
              >
                <Plus color="#162235" size={14} />
                <Text style={styles.addBtnText}>Add to Journey</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal visible={!!picked} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Add {picked?.title}</Text>
            <Text style={[styles.label, { color: theme.textMuted }]}>Select Day</Text>
            <View style={styles.dayRow}>
              {days.map((d) => (
                <TouchableOpacity
                  key={d.day}
                  onPress={() => setTargetDay(d.day)}
                  style={[
                    styles.dayChip,
                    { backgroundColor: targetDay === d.day ? theme.turquoise : theme.bg, borderColor: theme.border },
                  ]}
                >
                  <Text style={{ fontWeight: '800', color: targetDay === d.day ? '#162235' : theme.text }}>
                    {d.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={[styles.label, { color: theme.textMuted }]}>Time</Text>
            <TextInput
              value={targetTime}
              onChangeText={setTargetTime}
              placeholder="15:00"
              placeholderTextColor={theme.textMuted}
              style={[styles.modalInput, { color: theme.text, borderColor: theme.border }]}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setPicked(null)} style={{ padding: 10 }}>
                <Text style={{ color: theme.textMuted, fontWeight: '700' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={confirmAdd}
                style={[styles.confirmBtn, { backgroundColor: theme.coral, borderColor: theme.border }]}
              >
                <Text style={{ color: '#162235', fontWeight: '800' }}>Add Stop</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  heading: { fontSize: 30, fontWeight: '800', marginTop: 4, marginBottom: 16 },
  searchBox: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, height: 48, borderRadius: 12, borderWidth: 1.5, marginBottom: 14, ...HARD_SHADOW },
  input: { flex: 1, fontSize: 14, fontWeight: '600' },
  catRow: { marginBottom: 18 },
  catPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, borderWidth: 1.5, marginRight: 10, ...HARD_SHADOW },
  catText: { fontSize: 12, fontWeight: '700' },
  card: { flexDirection: 'row', borderRadius: 18, borderWidth: 1.5, overflow: 'hidden', marginBottom: 14, ...HARD_SHADOW },
  cardImg: { width: 110, height: '100%' },
  cardBody: { flex: 1, padding: 14 },
  cardCat: { fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  cardTitle: { fontSize: 17, fontWeight: '800', marginTop: 2 },
  cardMeta: { fontSize: 12, fontWeight: '500', marginVertical: 6 },
  addBtn: { flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1.5 },
  addBtnText: { color: '#162235', fontSize: 12, fontWeight: '800' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalCard: { borderRadius: 20, borderWidth: 1.5, padding: 20, ...HARD_SHADOW },
  modalTitle: { fontSize: 19, fontWeight: '800', marginBottom: 12 },
  label: { fontSize: 11, fontWeight: '800', marginBottom: 6, marginTop: 6 },
  dayRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  dayChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1.5 },
  modalInput: { borderWidth: 1.5, borderRadius: 10, padding: 10, fontSize: 14, fontWeight: '600', marginBottom: 12 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  confirmBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10, borderWidth: 1.5 },
});
