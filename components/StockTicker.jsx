import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import SectionCard from './SectionCard.jsx';

export default function StockTicker({ stocks }) {
  const highestValue = Math.max(...stocks.map((stock) => stock.value));

  return (
    <SectionCard title="Stock Ticker" rightContent={<Text style={styles.smallTag}>Live Simulation</Text>}>
      {stocks.map((stock) => {
        const isTop = stock.value === highestValue;
        const changeLabel = stock.change > 0 ? `+${stock.change}` : `${stock.change}`;

        return (
          <View key={stock.id} style={[styles.stockRow, isTop && styles.topStockRow]}>
            <View style={styles.stockHeaderRow}>
              <Text style={styles.stockSymbol}>{stock.symbol}</Text>
              <View style={styles.stockValueWrap}>
                <Text style={styles.stockValue}>{stock.value}</Text>
                <Text
                  style={[
                    styles.stockChange,
                    stock.change > 0 ? styles.positiveText : stock.change < 0 ? styles.negativeText : styles.neutralText,
                  ]}
                >
                  {changeLabel}
                </Text>
              </View>
            </View>
            <View style={styles.barBackground}>
              <View style={[styles.barFill, { width: `${(stock.value / 200) * 100}%` }]} />
            </View>
            {isTop && <Text style={styles.topPerformerText}>Top Performer</Text>}
          </View>
        );
      })}
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  smallTag: {
    color: '#93c5fd',
    fontWeight: '700',
    fontSize: 12,
  },
  stockRow: {
    backgroundColor: '#1f2937',
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
  },
  topStockRow: {
    borderWidth: 1,
    borderColor: '#facc15',
  },
  stockHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  stockSymbol: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '800',
  },
  stockValueWrap: {
    alignItems: 'flex-end',
  },
  stockValue: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
  },
  stockChange: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  positiveText: {
    color: '#34d399',
  },
  negativeText: {
    color: '#f87171',
  },
  neutralText: {
    color: '#cbd5e1',
  },
  topPerformerText: {
    color: '#fde047',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 6,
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
