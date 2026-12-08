import { View, Text, Pressable, StyleSheet } from 'react-native';

const STUDENT_NAME = 'Travis Eweka';
const STUDENT_ID = '101583426';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Full name</Text>
        <Text style={styles.value}>{STUDENT_NAME}</Text>
        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>{STUDENT_ID}</Text>
        <Text style={styles.course}>COMP3074 – Assignment 2</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Pay Calculator</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F4F7FB' },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 20, elevation: 2 },
  label: { fontSize: 14, color: '#666', marginTop: 8 },
  value: { fontSize: 22, fontWeight: '700', color: '#1F4E79' },
  course: { marginTop: 16, color: '#666' },
  button: {
    marginTop: 24,
    backgroundColor: '#1F4E79',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
