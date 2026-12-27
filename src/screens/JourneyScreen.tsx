import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WifiOff, CheckCircle2, Circle, Trash2, Plus } from 'lucide-react-native';
import { useVoyura } from '../context/VoyuraContext';
import { COLORS, HARD_SHADOW } from '../theme/colors';

export default function JourneyScreen() {
  const { mode, tripTitle, days, toggleStopDone, addStopToDay, deleteStopFromDay } = useVoyura();
  const theme = COLORS[mode];

  const [selectedDay, setSelectedDay] = useState(1);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('13:00');
  const [newNote, setNewNote] = useState('');

  const activePlan = days.find((d) => d.day === selectedDay) || days[0];

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    addStopToDay(selectedDay, {
      time: newTime.trim() || '12:00',
      title: newTitle.trim(),
      note: newNote.trim() || 'Custom stop',
    });
    setNewTitle('');
    setNewNote('');
    setAddModalVisible(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]} edges={[]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <View>
            <Text style={[styles.kicker, { color: theme.coral }]}>CURRENT / UPCOMING TRIP</Text>
            <Text style={[styles.heading, { color: theme.text }]}>{tripTitle}</Text>
          </View>
          <View
            style={[
              styles.offlinePill,
              { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
            ]}
          >
            <WifiOff color={theme.turquoise} size={14} />
            <Text style={[styles.offlineText, { color: theme.text }]}>Offline</Text>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayTabs}>
          {days.map((d) => {
            const active = d.day === selectedDay;
            return (
              <TouchableOpacity
                key={d.day}
                onPress={() => setSelectedDay(d.day)}
                style={[
                  styles.dayTab,
                  {
                    backgroundColor: active ? theme.coral : theme.surface,
                    borderColor: theme.border,
                  },
                ]}
              >
                <Text style={[styles.dayTabText, { color: active ? '#162235' : theme.text }]}>
                  {d.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {activePlan.stops.map((stop) => (
          <View
            key={stop.id}
            style={[
              styles.stopCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <TouchableOpacity onPress={() => toggleStopDone(selectedDay, stop.id)}>
              {stop.done ? (
                <CheckCircle2 color={theme.turquoise} size={22} />
              ) : (
                <Circle color={theme.textMuted} size={22} />
              )}
            </TouchableOpacity>
            <View style={styles.stopInfo}>
              <Text style={[styles.stopTime, { color: theme.coral }]}>{stop.time}</Text>
              <Text
                style={[
                  styles.stopTitle,
                  {
                    color: theme.text,
                    textDecorationLine: stop.done ? 'line-through' : 'none',
                  },
                ]}
              >
                {stop.title}
              </Text>
              <Text style={[styles.stopNote, { color: theme.textMuted }]}>{stop.note}</Text>
            </View>
            <TouchableOpacity onPress={() => deleteStopFromDay(selectedDay, stop.id)}>
              <Trash2 color={theme.textMuted} size={18} />
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity
          onPress={() => setAddModalVisible(true)}
          style={[styles.addBtn, { backgroundColor: theme.turquoise, borderColor: theme.border }]}
        >
          <Plus color="#162235" size={18} />
          <Text style={styles.addBtnText}>Add stop to Day {selectedDay}</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={addModalVisible} transparent animationType="fade">
        <View style={styles.subBackdrop}>
          <View
            style={[styles.subCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Text style={[styles.subTitle, { color: theme.text }]}>
              New Stop (Day {selectedDay})
            </Text>
            <TextInput
              placeholder="Stop name (e.g., Harbor Café)"
              placeholderTextColor={theme.textMuted}
              value={newTitle}
              onChangeText={setNewTitle}
              style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            />
            <TextInput
              placeholder="Time (e.g., 13:30)"
              placeholderTextColor={theme.textMuted}
              value={newTime}
              onChangeText={setNewTime}
              style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            />
            <TextInput
              placeholder="Short note (optional)"
              placeholderTextColor={theme.textMuted}
              value={newNote}
              onChangeText={setNewNote}
              style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            />
            <View style={styles.subActions}>
              <TouchableOpacity onPress={() => setAddModalVisible(false)} style={{ padding: 10 }}>
                <Text style={{ color: theme.textMuted, fontWeight: '700' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleAdd}
                style={[
                  styles.saveBtn,
                  { backgroundColor: theme.coral, borderColor: theme.border },
                ]}
              >
                <Text style={{ color: '#162235', fontWeight: '800' }}>Save Stop</Text>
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
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.3 },
  heading: { fontSize: 28, fontWeight: '800', marginTop: 2 },
  offlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  offlineText: { fontSize: 11, fontWeight: '800' },
  dayTabs: { marginBottom: 18 },
  dayTab: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1.5,
    marginRight: 10,
    ...HARD_SHADOW,
  },
  dayTabText: { fontSize: 13, fontWeight: '800' },
  stopCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    borderRadius: 16,
    borderWidth: 1.5,
    marginBottom: 12,
    ...HARD_SHADOW,
  },
  stopInfo: { flex: 1 },
  stopTime: { fontSize: 11, fontWeight: '800' },
  stopTitle: { fontSize: 15, fontWeight: '800', marginTop: 2 },
  stopNote: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    marginTop: 8,
    ...HARD_SHADOW,
  },
  addBtnText: { color: '#162235', fontWeight: '800', fontSize: 14 },
  subBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: 20,
  },
  subCard: { borderRadius: 20, borderWidth: 1.5, padding: 20, ...HARD_SHADOW },
  subTitle: { fontSize: 19, fontWeight: '800', marginBottom: 12 },
  input: {
    borderWidth: 1.5,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    fontSize: 14,
    fontWeight: '600',
  },
  subActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 6 },
  saveBtn: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10, borderWidth: 1.5 },
});
