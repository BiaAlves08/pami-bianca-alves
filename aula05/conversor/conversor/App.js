import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './App.styles';
import { Button } from './src/components/Button';
import { Input } from './src/components/Input';
import { ResultCard } from './src/components/ResultCard';
import { currencies } from './src/constants/currencies';
import { exchangeRateApi } from './src/services/api';
import { colors } from './src/styles/colors';
import { convertCurrency } from './src/utils/convert';

export default function App() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('BRL');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(null);

  async function fetchExchangeRate() {
    if (!amount) return;
    const value = amount.replace(',', '.');
    if (Number.isNaN(Number(value))) {
      Alert.alert('Erro', 'Digite um valor válido.');
      return;
    }
    try {
      setLoading(true);
      const data = await exchangeRateApi(fromCurrency);
      const rate = data.rates[toCurrency];
      setExchangeRate(rate);
      setResult(convertCurrency(value, rate));
    } catch (error) {
      Alert.alert('Erro', 'Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  function clearResult() {
    setResult('');
    setExchangeRate(null);
  }

  function swapCurrency() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    clearResult();
  }

  function renderCurrencies(selected, onSelect, variant) {
    return (
      <View style={styles.currencyGrid}>
        {currencies.map((currency) => (
          <Button
            key={currency.code}
            currency={currency}
            variant={variant}
            isSelected={selected === currency.code}
            onPress={() => {
              onSelect(currency.code);
              clearResult();
            }}
          />
        ))}
      </View>
    );
  }

  const disabled = !amount || loading;

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <StatusBar style="light" />
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Conversor de Moedas</Text>
            <Text style={styles.subtitle}>Converta valores entre diferentes moedas</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>De:</Text>
            {renderCurrencies(fromCurrency, setFromCurrency, 'primary')}

            <Input
              label="Valor:"
              value={amount}
              onChangeText={(text) => {
                setAmount(text);
                clearResult();
              }}
            />

            <TouchableOpacity style={styles.swapButton} onPress={swapCurrency}>
              <Text style={styles.swapButtonText}>↑↓</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Para:</Text>
            {renderCurrencies(toCurrency, setToCurrency, 'secondary')}
          </View>

          <TouchableOpacity
            style={[styles.convertButton, disabled && styles.convertButtonDisabled]}
            onPress={fetchExchangeRate}
            disabled={disabled}
          >
            {loading ? (
              <ActivityIndicator color={colors.text} />
            ) : (
              <Text style={styles.swapButtonText}>Converter</Text>
            )}
          </TouchableOpacity>

          <ResultCard
            exchangeRate={exchangeRate}
            result={result}
            fromCurrency={fromCurrency}
            toCurrency={toCurrency}
            currencies={currencies}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
