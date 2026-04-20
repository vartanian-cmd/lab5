import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import SectionCard from './SectionCard.jsx';

export default function NameGenerator({
  nameCountInput,
  setNameCountInput,
  generatedNames,
  nameHistory,
  onGenerate,
}) {
  return (
    <>
      <SectionCard title="Name Generator">
        <Text style={styles.bodyText}>Enter how many unique names to generate.</Text>

        <View style={styles.inputRow}>
          <TextInput
            value={nameCountInput}
            onChangeText={setNameCountInput}
            keyboardType="numeric"
            placeholder="Number of names"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />

          <TouchableOpacity style={styles.primaryButton} onPress={onGenerate}>
            <Text style={styles.primaryButtonText}>Generate</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.helperText}>
          Duplicates are prevented within each generation.
        </Text>
      </SectionCard>

      <SectionCard title="Generated Names">
        {generatedNames.length === 0 ? (
          <Text style={styles.bodyText}>No names generated yet.</Text>
        ) : (
          generatedNames.map((name, index) => (
            <Text key={`${name}-${index}`} style={styles.listItemText}>
              {index + 1}. {name}
            </Text>
          ))
        )}
      </SectionCard>

      <SectionCard title="Generation History">
        {nameHistory.length === 0 ? (
          <Text style={styles.bodyText}>No history saved yet.</Text>
        ) : (
          nameHistory.map((entry) => (
            <View key={entry.id} style={styles.historyBlock}>
              <Text style={styles.historyTitle}>
                {entry.timestamp} • {entry.count} names
              </Text>
              <Text style={styles.historyNames}>{entry.names.join(', ')}</Text>
            </View>
          ))
        )}
      </SectionCard>
    </>
  );
}

const styles = StyleSheet.create({
  bodyText: {
    color: '#cbd5e1',
    fontSize: 15,
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#1f2937',
    color: '#f8fafc',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  primaryButton: {
    backgroundColor: '#38bdf8',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  primaryButtonText: {
    color: '#082f49',
    fontWeight: '800',
  },
  helperText: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 8,
  },
  listItemText: {
    color: '#e2e8f0',
    fontSize: 15,
    marginBottom: 6,
  },
  historyBlock: {
    backgroundColor: '#1f2937',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  historyTitle: {
    color: '#f8fafc',
    fontWeight: '700',
    marginBottom: 6,
  },
  historyNames: {
    color: '#cbd5e1',
    lineHeight: 20,
  },
});