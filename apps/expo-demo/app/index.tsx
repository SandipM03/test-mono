import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';


export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [checked, setChecked] = useState(false);
  const [selectValue, setSelectValue] = useState('');

  const fruits = [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Orange', value: 'orange' },
    { label: 'Grape', value: 'grape' },
    { label: 'Mango', value: 'mango' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>UI Library Demo</Text>
        <Text style={styles.subtitle}>Native Components (React Native + NativeWind)</Text>

        {/* Buttons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buttons</Text>
          <View style={styles.buttonGroup}>
            <Button variant="default">Default Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="destructive">Destructive</Button>
          </View>
          <View style={styles.buttonGroup}>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </View>
          <View style={styles.buttonGroup}>
            <Button disabled>Disabled Button</Button>
          </View>
        </View>

        {/* Inputs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Input</Text>
          <View style={styles.inputGroup}>
            <Input
              placeholder="Enter your name"
              value={inputValue}
              onChangeText={setInputValue}
            />
            <Input placeholder="Disabled input" editable={false} />
            <Input placeholder="Password" secureTextEntry />
            <Input placeholder="Email" keyboardType="email-address" />
          </View>
          {inputValue ? (
            <Text style={styles.resultText}>You typed: {inputValue}</Text>
          ) : null}
        </View>

        {/* Checkbox */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Checkbox</Text>
          <View style={styles.checkboxGroup}>
            <View style={styles.checkboxRow}>
              <Checkbox checked={checked} onCheckedChange={setChecked} />
              <Text style={styles.checkboxLabel}>Accept terms and conditions</Text>
            </View>
            <View style={styles.checkboxRow}>
              <Checkbox disabled />
              <Text style={[styles.checkboxLabel, styles.disabledText]}>
                Disabled checkbox
              </Text>
            </View>
          </View>
          {checked ? (
            <Text style={styles.successText}>Terms accepted!</Text>
          ) : null}
        </View>

        {/* Select */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select</Text>
          <Select
            value={selectValue}
            onValueChange={setSelectValue}
            placeholder="Select a fruit"
            options={fruits}
          />
          {selectValue ? (
            <Text style={styles.resultText}>Selected: {selectValue}</Text>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
  },
  section: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  buttonGroup: {
    gap: 12,
    marginBottom: 12,
  },
  inputGroup: {
    gap: 16,
  },
  checkboxGroup: {
    gap: 16,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#374151',
  },
  disabledText: {
    color: '#9ca3af',
  },
  resultText: {
    marginTop: 16,
    fontSize: 14,
    color: '#6b7280',
  },
  successText: {
    marginTop: 16,
    fontSize: 14,
    color: '#10b981',
  },
});
