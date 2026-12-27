import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sun, Moon, Bell, Wallet, CloudSun, X, ChevronUp } from 'lucide-react-native';
import { useVoyura } from '../context/VoyuraContext';
import { COLORS, HARD_SHADOW } from '../theme/colors';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ onOpenJourney }: { onOpenJourney: () => void }) {
  const { mode, toggleTheme, tripTitle, days } = useVoyura();
  const theme = COLORS[mode];
  const [showBudget, setShowBudget] = useState(false);
  const [notifierVisible, setNotifierVisible] = useState(true);

  const totalStops = days.reduce((acc, d) => acc + d.stops.length, 0);

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <MapView
        style={styles.map}
        mapType="standard"
        userInterfaceStyle={mode}
        showsCompass={false}
        showsScale={false}
        initialRegion={{
          latitude: 52.4084,
          longitude: 12.5625,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
      >
        <Marker
          coordinate={{ latitude: 52.416, longitude: 12.548 }}
          title="Peace Tower on Marienberg"
        />
        <Marker
          coordinate={{ latitude: 52.4084, longitude: 12.5625 }}
          title="Brandenburg Altstadt"
        />
      </MapView>

      <SafeAreaView style={styles.topRow} edges={['top']}>
        <View style={[styles.pill, { backgroundColor: theme.badgeBg, borderColor: theme.border }]}>
          <CloudSun color={theme.coral} size={16} />
          <Text style={[styles.pillText, { color: theme.text }]}>2°C • Clear</Text>
        </View>

        <View style={styles.rightActions}>
          <TouchableOpacity
            onPress={() => setShowBudget(!showBudget)}
            style={[
              styles.iconBtn,
              { backgroundColor: theme.turquoise, borderColor: theme.border },
            ]}
          >
            <Wallet color="#162235" size={18} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={toggleTheme}
            style={[
              styles.iconBtn,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            {mode === 'light' ? (
              <Moon color={theme.text} size={18} />
            ) : (
              <Sun color={theme.text} size={18} />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setNotifierVisible(true)}
            style={[
              styles.iconBtn,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Bell color={theme.text} size={18} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {showBudget && (
        <View
          style={[
            styles.budgetCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.budgetLabel, { color: theme.textMuted }]}>TRIP BUDGET</Text>
          <Text style={[styles.budgetValue, { color: theme.text }]}>€142.50 left</Text>
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { backgroundColor: theme.turquoise, width: '62%' }]}
            />
          </View>
        </View>
      )}

      {notifierVisible && (
        <TouchableOpacity
          activeOpacity={0.92}
          onPress={onOpenJourney}
          style={[
            styles.notifierCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.kicker, { color: theme.coral }]}>
              TRIP NOTIFIER • ACTIVE / UPCOMING
            </Text>
            <Text style={[styles.tripTitle, { color: theme.text }]}>{tripTitle}</Text>
            <Text style={[styles.tripSub, { color: theme.textMuted }]}>
              {days.length} days • {totalStops} stops • Tap to pull up Journey drawer
            </Text>
          </View>
          <View style={styles.notifierActions}>
            <View
              style={[
                styles.drawerChip,
                { backgroundColor: theme.turquoise, borderColor: theme.border },
              ]}
            >
              <ChevronUp color="#162235" size={16} />
            </View>
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                setNotifierVisible(false);
              }}
              hitSlop={8}
            >
              <X color={theme.textMuted} size={18} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    width,
    height,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
    ...HARD_SHADOW,
  },
  pillText: { fontSize: 13, fontWeight: '800' },
  rightActions: { flexDirection: 'row', gap: 10 },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    ...HARD_SHADOW,
  },
  budgetCard: {
    position: 'absolute',
    top: 112,
    right: 18,
    width: 190,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    ...HARD_SHADOW,
  },
  budgetLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  budgetValue: { fontSize: 20, fontWeight: '800', marginVertical: 4 },
  progressTrack: {
    height: 8,
    backgroundColor: '#CBD5E1',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 999 },
  notifierCard: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 104,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...HARD_SHADOW,
  },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.1 },
  tripTitle: { fontSize: 20, fontWeight: '800', marginTop: 2 },
  tripSub: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  notifierActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  drawerChip: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
