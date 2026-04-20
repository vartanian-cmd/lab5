import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import SectionCard from './SectionCard.jsx';

export default function OilMonitor({ pumps, onTogglePump }) {
  return (
    <SectionCard title="Oil Pump Monitor" rightContent={<Text style={styles.smallTag}>{pumps.length} Pumps</Text>}>
      <View style={styles.pumpGrid}>
        {pumps.map((pump) => (
          <View key={pump.id} style={[styles.pumpCard, pump.alert && styles.pumpCardAlert]}>
            <View style={styles.pumpHeader}>
              <Text style={styles.pumpName}>{pump.name}</Text>
              <Switch value={pump.active} onValueChange={() => onTogglePump(pump.id)} />
            </View>

            <Text style={styles.pumpMetric}>Current Value: {pump.value}</Text>
            <Text style={styles.pumpMetric}>Direction: {pump.direction > 0 ? 'Increasing' : 'Decreasing'}</Text>
            <Text style={styles.pumpMetric}>Total Output: {pump.total}</Text>
            <Text style={[styles.pumpMetric, pump.alert ? styles.alertText : styles.normalText]}>
              Status: {pump.alert ? 'ALERT' : 'Stable'}
            </Text>

            <View style={styles.barBackground}>
              <View style={[styles.barFill, { width: `${pump.value}%` }]} />
            </View>
          </View>
        ))}
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  smallTag: {
    color: '#93c5fd',
    fontWeight: '700',
    fontSize: 12,
  },
  pumpGrid: {
    gap: 12,
  },
  pumpCard: {
    backgroundColor: '#1f2937',
    borderRadius: 14,
    padding: 14,
  },
  pumpCardAlert: {
    borderWidth: 1,
    borderColor: '#fb7185',
  },
  pumpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  pumpName: {
    color: '#f8fafc',
    fontSize: 17,
    fontWeight: '800',
  },
  pumpMetric: {
    color: '#e2e8f0',
    marginBottom: 6,
    fontSize: 14,
  },
  alertText: {
    color: '#fb7185',
    fontWeight: '800',
  },
  normalText: {
    color: '#34d399',
    fontWeight: '700',
  },
  barBackground: {
    width: '100%',
    height: 12,
    backgroundColor: '#334155',
    borderRadius: 999,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#38bdf8',
    borderRadius: 999,
  },
});
