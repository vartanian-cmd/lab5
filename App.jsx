import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SafeAreaView, View, StyleSheet, ScrollView } from 'react-native';

import Dashboard from './components/Dashboard.jsx';
import NavigationTabs from './components/NavigationTabs.jsx';
import NameGenerator from './components/NameGenerator.jsx';
import OilMonitor from './components/OilMonitor.jsx';
import StockTicker from './components/StockTicker.jsx';

import {
  INITIAL_PUMPS,
  INITIAL_STOCKS,
  PUMP_MAX,
  PUMP_MIN,
  SCREENS,
  STOCK_MAX,
  STOCK_MIN,
} from './utils/constants.js';
import { clamp, randomInt } from './utils/helpers.js';
import { generateUniqueNames } from './utils/nameUtils.js';

export default function App() {
  const [screen, setScreen] = useState(SCREENS.DASHBOARD);
  const [isPaused] = useState(false);

  const [stocks, setStocks] = useState(INITIAL_STOCKS);
  const [nameCountInput, setNameCountInput] = useState('5');
  const [generatedNames, setGeneratedNames] = useState([]);
  const [nameHistory, setNameHistory] = useState([]);
  const [pumps, setPumps] = useState(INITIAL_PUMPS);

  const stockIntervalRef = useRef(null);
  const pumpIntervalRef = useRef(null);

  useEffect(() => {
    if (stockIntervalRef.current) clearInterval(stockIntervalRef.current);
    if (isPaused) return;

    stockIntervalRef.current = setInterval(() => {
      setStocks((prevStocks) =>
        prevStocks
          .map((stock) => {
            const delta = randomInt(-10, 10);
            const nextValue = clamp(stock.value + delta, STOCK_MIN, STOCK_MAX);
            return {
              ...stock,
              value: nextValue,
              change: nextValue - stock.value,
            };
          })
          .sort((a, b) => b.value - a.value)
      );
    }, 1200);

    return () => {
      if (stockIntervalRef.current) clearInterval(stockIntervalRef.current);
    };
  }, [isPaused]);

  useEffect(() => {
    if (pumpIntervalRef.current) clearInterval(pumpIntervalRef.current);
    if (isPaused) return;

    pumpIntervalRef.current = setInterval(() => {
      setPumps((prevPumps) =>
        prevPumps.map((pump) => {
          if (!pump.active) return pump;

          const step = randomInt(4, 12);
          let nextValue = pump.value + step * pump.direction;
          let nextDirection = pump.direction;

          if (nextValue <= PUMP_MIN) {
            nextValue = PUMP_MIN;
            nextDirection = 1;
          } else if (nextValue >= PUMP_MAX) {
            nextValue = PUMP_MAX;
            nextDirection = -1;
          }

          const nextTotal = pump.total + randomInt(3, 9);
          const nextAlert = nextValue >= 90 || nextValue <= 10;

          return {
            ...pump,
            value: nextValue,
            direction: nextDirection,
            total: nextTotal,
            alert: nextAlert,
          };
        })
      );
    }, 1000);

    return () => {
      if (pumpIntervalRef.current) clearInterval(pumpIntervalRef.current);
    };
  }, [isPaused]);

  const handleGenerateNames = () => {
    const parsed = parseInt(nameCountInput, 10);
    const maxPossible = 24 * 24;
    const safeCount = Number.isNaN(parsed) ? 0 : clamp(parsed, 1, maxPossible);
    const results = generateUniqueNames(safeCount);

    setGeneratedNames(results);

    if (results.length > 0) {
      setNameHistory((prev) => [
        {
          id: `${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          count: results.length,
          names: results,
        },
        ...prev,
      ]);
    }
  };

  const togglePumpActive = (pumpId) => {
    setPumps((prevPumps) =>
      prevPumps.map((pump) =>
        pump.id === pumpId ? { ...pump, active: !pump.active } : pump
      )
    );
  };

  const dashboardStats = useMemo(() => {
    const totalStocks = stocks.length;
    const averageStockValue =
      totalStocks === 0
        ? 0
        : stocks.reduce((sum, stock) => sum + stock.value, 0) / totalStocks;

    const highestStock = [...stocks].sort((a, b) => b.value - a.value)[0];
    const totalPumpOutput = pumps.reduce((sum, pump) => sum + pump.total, 0);
    const activePumpCount = pumps.filter((pump) => pump.active).length;
    const alertPumpCount = pumps.filter((pump) => pump.alert).length;

    return {
      totalStocks,
      averageStockValue,
      highestStock,
      totalPumpOutput,
      activePumpCount,
      alertPumpCount,
      generatedNameCount: generatedNames.length,
      historyCount: nameHistory.length,
    };
  }, [stocks, pumps, generatedNames, nameHistory]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.navWrapper}>
          <NavigationTabs screen={screen} setScreen={setScreen} />
        </View>

        <ScrollView contentContainerStyle={styles.contentContainer}>
          {screen === SCREENS.DASHBOARD && <Dashboard stats={dashboardStats} />}
          {screen === SCREENS.STOCKS && <StockTicker stocks={stocks} />}
          {screen === SCREENS.NAMES && (
            <NameGenerator
              nameCountInput={nameCountInput}
              setNameCountInput={setNameCountInput}
              generatedNames={generatedNames}
              nameHistory={nameHistory}
              onGenerate={handleGenerateNames}
            />
          )}
          {screen === SCREENS.OIL && (
            <OilMonitor pumps={pumps} onTogglePump={togglePumpActive} />
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  navWrapper: {
    marginBottom: 8,
    flexGrow: 0,
  },
  contentContainer: {
    paddingBottom: 28,
    gap: 14,
  },
});