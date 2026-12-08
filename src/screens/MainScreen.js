import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { calculatePay, parseInput, formatMoney } from '../utils/payCalculator';

export default function MainScreen() {
  // Input state
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // Output state
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    Keyboard.dismiss();
    const h = parseInput(hours);
    const r = parseInput(rate);
    const t = parseInput(taxRate);

    if (h === null || r === null || t === null) {
      setResult(null);
      setError('Please enter valid, non-negative numbers in all three fields.');
      return;
    }
    if (t > 100) {
      setResult(null);
      setError('Tax rate must be between 0 and 100 percent.');
      return;
    }

    setError('');
    setResult(calculatePay(h, r, t));
  };

  const handleClear = () => {
    setHours('');
    setRate('');
    setTaxRate('');
    setResult(null);
    setError('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Enter your details</Text>

        <Text style={styles.label}>Number of hours worked</Text>
        <TextInput
          style={styles.input}
          value={hours}
          onChangeText={setHours}
          placeholder="e.g. 45"
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Hourly rate ($)</Text>
        <TextInput
          style={styles.input}
          value={rate}
          onChangeText={setRate}
          placeholder="e.g. 20"
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Tax rate (%)</Text>
        <TextInput
          style={styles.input}
          value={taxRate}
          onChangeText={setTaxRate}
          placeholder="e.g. 13"
          keyboardType="decimal-pad"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.buttonRow}>
          <Pressable
            style={({ pressed }) => [styles.button, styles.primary, pressed && styles.pressed]}
            onPress={handleCalculate}
          >
            <Text style={styles.buttonText}>Calculate</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.button, styles.secondary, pressed && styles.pressed]}
            onPress={handleClear}
          >
            <Text style={[styles.buttonText, styles.secondaryText]}>Clear</Text>
          </Pressable>
        </View>

        {result && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Results</Text>
            <ResultRow label="Pay" value={result.pay} />
            <ResultRow label="Overtime pay" value={result.overtimePay} />
            <ResultRow label="Total pay" value={result.totalPay} bold />
            <ResultRow label="Tax" value={result.tax} />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function ResultRow({ label, value, bold }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rowValue, bold && styles.bold]}>{formatMoney(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F4F7FB' },
  container: { padding: 20 },
  heading: { fontSize: 22, fontWeight: '700', color: '#1F4E79', marginBottom: 12 },
  label: { fontSize: 15, color: '#333', marginTop: 12, marginBottom: 6 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#C9D3E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  error: { color: '#B00020', marginTop: 12 },
  buttonRow: { flexDirection: 'row', marginTop: 20, gap: 12 },
  button: { flex: 1, paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  primary: { backgroundColor: '#1F4E79' },
  secondary: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#1F4E79' },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondaryText: { color: '#1F4E79' },
  card: {
    marginTop: 24,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#1F4E79', marginBottom: 8 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E1E6EE',
  },
  rowLabel: { fontSize: 16, color: '#333' },
  rowValue: { fontSize: 16, color: '#333' },
  bold: { fontWeight: '700', color: '#1F4E79' },
});
