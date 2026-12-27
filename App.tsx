import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Route, Compass, Camera, ShieldCheck, BookImage, X } from 'lucide-react-native';

import { VoyuraProvider, useVoyura } from './src/context/VoyuraContext';
import { COLORS, HARD_SHADOW } from './src/theme/colors';

import HomeScreen from './src/screens/HomeScreen';
import JourneyDrawerContent from './src/screens/JourneyScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import CapturesScreen from './src/screens/CapturesScreen';
import VaultScreen from './src/screens/VaultScreen';
import KeepsakesScreen from './src/screens/KeepsakesScreen';

const { height: SCREEN_H } = Dimensions.get('window');
const TAB_BAR_H = 74;
const HALF_HEIGHT = Math.round(SCREEN_H * 0.52);
const FULL_HEIGHT = Math.round(SCREEN_H * 0.92);

type TabKey = 'journey' | 'explore' | 'capture' | 'vault' | 'keepsakes' | null;

const TABS: { key: Exclude<TabKey, null>; label: string; Icon: any }[] = [
  { key: 'journey', label: 'Journey', Icon: Route },
  { key: 'explore', label: 'Explore', Icon: Compass },
  { key: 'capture', label: 'Capture', Icon: Camera },
  { key: 'vault', label: 'Vault', Icon: ShieldCheck },
  { key: 'keepsakes', label: 'Keepsakes', Icon: BookImage },
];

function VoyuraShell() {
  const { mode } = useVoyura();
  const theme = COLORS[mode];

  const [activeTab, setActiveTab] = useState<TabKey>(null);
  const [expanded, setExpanded] = useState(false);

  // Height animation for the drawer: 0 -> HALF_HEIGHT -> FULL_HEIGHT
  const sheetHeight = useRef(new Animated.Value(0)).current;

  const animateTo = (target: number, isExpanded: boolean) => {
    setExpanded(isExpanded);
    Animated.spring(sheetHeight, {
      toValue: target,
      useNativeDriver: false,
      bounciness: 4,
    }).start();
  };

  const openTab = (tab: Exclude<TabKey, null>) => {
    if (activeTab === tab) {
      // Tapping the active tab again closes the drawer to reveal the map
      closeDrawer();
      return;
    }
    setActiveTab(tab);
    animateTo(HALF_HEIGHT, false);
  };

  const closeDrawer = () => {
    Animated.timing(sheetHeight, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start(() => {
      setActiveTab(null);
      setExpanded(false);
    });
  };

  const toggleExpand = () => {
    if (expanded) animateTo(HALF_HEIGHT, false);
    else animateTo(FULL_HEIGHT, true);
  };

  // Swipe up/down on the drawer handle
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 8,
      onPanResponderRelease: (_, g) => {
        if (g.dy < -40) {
          animateTo(FULL_HEIGHT, true);
        } else if (g.dy > 90 && !expanded) {
          closeDrawer();
        } else if (g.dy > 40) {
          animateTo(HALF_HEIGHT, false);
        }
      },
    })
  ).current;

  const renderDrawerContent = () => {
    switch (activeTab) {
      case 'journey':
        return <JourneyDrawerContent />;
      case 'explore':
        return <ExploreScreen />;
      case 'capture':
        return <CapturesScreen />;
      case 'vault':
        return <VaultScreen />;
      case 'keepsakes':
        return <KeepsakesScreen />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.root}>
      {/* ALWAYS-VISIBLE LIVE MAP HOME SCREEN */}
      <HomeScreen onOpenJourney={() => openTab('journey')} />

      {/* UNIFIED HALF / FULL PULL-UP DRAWER */}
      {activeTab && (
        <Animated.View
          style={[
            styles.drawerContainer,
            {
              height: sheetHeight,
              bottom: TAB_BAR_H,
              backgroundColor: theme.bg,
              borderColor: theme.border,
            },
          ]}
        >
          <View {...panResponder.panHandlers} style={styles.handleArea}>
            <View style={[styles.handleBar, { backgroundColor: theme.textMuted }]} />
            <View style={styles.handleMeta}>
              <TouchableOpacity onPress={toggleExpand}>
                <Text style={[styles.handleLabel, { color: theme.textMuted }]}>
                  {activeTab.toUpperCase()} • {expanded ? 'TAP FOR HALF' : 'PULL UP FOR FULL'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={closeDrawer} hitSlop={10}>
                <X color={theme.text} size={18} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.drawerBody}>{renderDrawerContent()}</View>
        </Animated.View>
      )}

      {/* PERSISTENT BOTTOM NAV BAR */}
      <SafeAreaView
        edges={['bottom']}
        style={[
          styles.tabBar,
          { backgroundColor: theme.tabBg, borderTopColor: theme.border },
        ]}
      >
        {TABS.map(({ key, label, Icon }) => {
          const isActive = activeTab === key;
          return (
            <TouchableOpacity
              key={key}
              onPress={() => openTab(key)}
              style={styles.tabBtn}
              activeOpacity={0.8}
            >
              <Icon color={isActive ? theme.coral : theme.textMuted} size={22} />
              <Text
                style={[
                  styles.tabLabel,
                  { color: isActive ? theme.coral : theme.textMuted },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </SafeAreaView>
    </View>
  );
}

export default function App() {
  return (
    <VoyuraProvider>
      <SafeAreaProvider>
        <VoyuraShell />
      </SafeAreaProvider>
    </VoyuraProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  drawerContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderTopWidth: 2,
    borderLeftWidth: 1.5,
    borderRightWidth: 1.5,
    overflow: 'hidden',
    ...HARD_SHADOW,
  },
  handleArea: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 6,
    paddingHorizontal: 18,
  },
  handleBar: { width: 42, height: 5, borderRadius: 999, marginBottom: 6 },
  handleMeta: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  handleLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  drawerBody: { flex: 1 },
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: TAB_BAR_H,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: 1.5,
    paddingTop: 8,
  },
  tabBtn: { alignItems: 'center', justifyContent: 'center', gap: 3, flex: 1 },
  tabLabel: { fontSize: 10, fontWeight: '700' },
});
