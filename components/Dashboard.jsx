import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SectionCard from './SectionCard.jsx';

export default function Dashboard({ stats }) {
  return (
    <>
      <SectionCard title="System Overview">
        <View style={styles.dashboardGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.totalStocks}</Text>
            <Text style={styles.statLabel}>Stocks Tracked</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.averageStockValue.toFixed(1)}</Text>
            <Text style={styles.statLabel}>Avg Stock Value</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.totalPumpOutput}</Text>
            <Text style={styles.statLabel}>Total Pump Output</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.activePumpCount}</Text>
            <Text style={styles.statLabel}>Active Pumps</Text>
          </View>
        </View>
      </SectionCard>

      <SectionCard title="Top Performing Stock">
        <Text style={styles.topStockSymbol}>
          {stats.highestStock ? stats.highestStock.symbol : 'N/A'}
        </Text>
        <Text style={styles.topStockValue}>
          Value: {stats.highestStock ? stats.highestStock.value : 0}
        </Text>
        <Text style={styles.topStockChange}>
          Change:{' '}
          {stats.highestStock
            ? stats.highestStock.change > 0
              ? `+${stats.highestStock.change}`
              : stats.highestStock.change
            : 0}
        </Text>
      </SectionCard>

    </>
  );
}

const styles = StyleSheet.create({
  dashboardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statBox: {
    width: '48%',
    backgroundColor: '#1f2937',
    borderRadius: 14,
    padding: 14,
  },
  statValue: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    color: '#94a3b8',
    marginTop: 6,
    fontSize: 13,
  },
  highlightText: {
    color: '#e2e8f0',
    fontSize: 15,
    marginBottom: 8,
  },
  topStockSymbol: {
    color: '#fde047',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  topStockValue: {
    color: '#f8fafc',
    fontSize: 16,
    marginBottom: 6,
  },
  topStockChange: {
    color: '#cbd5e1',
    fontSize: 16,
  },
});