import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { SCREENS } from '../utils/constants.js';

function NavButton({ label, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.navButton, active && styles.navButtonActive]}
      onPress={onPress}
    >
      <Text style={[styles.navButtonText, active && styles.navButtonTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function NavigationTabs({ screen, setScreen }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.navScroll}
      contentContainerStyle={styles.navRow}
    >
      <NavButton
        label="Dashboard"
        active={screen === SCREENS.DASHBOARD}
        onPress={() => setScreen(SCREENS.DASHBOARD)}
      />
      <NavButton
        label="Stocks"
        active={screen === SCREENS.STOCKS}
        onPress={() => setScreen(SCREENS.STOCKS)}
      />
      <NavButton
        label="Names"
        active={screen === SCREENS.NAMES}
        onPress={() => setScreen(SCREENS.NAMES)}
      />
      <NavButton
        label="Oil Monitor"
        active={screen === SCREENS.OIL}
        onPress={() => setScreen(SCREENS.OIL)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  navScroll: {
    maxHeight: 64,
    flexGrow: 0,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 8,
    gap: 8,
  },
  navButton: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  navButtonActive: {
    backgroundColor: '#38bdf8',
    borderColor: '#38bdf8',
  },
  navButtonText: {
    color: '#e2e8f0',
    fontWeight: '600',
  },
  navButtonTextActive: {
    color: '#082f49',
  },
});