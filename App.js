import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Button } from './src/components/button';
import { styles } from './App.styles';
import { currencies } from './src/constants/currencies';
import { Input } from './src/components/input';
import { ResultCard} from './src/components/ResultCard';
import { ExchangeRateApi } from './src/services/api';
import { useState } from 'react';
import { convertCurrency } from './src/services/api';



export default function App() {

    const [amount, setAmount] = useState(''); 
    const [fromCurrency, setFromCurrency] = useState('USD'); 
    const [toCurrency, setToCurrency] = useState('BRL'); 
    const [result, setResult] = useState(''); 
    const [exchangeRate, setExchangeRate] = useState(null);


  async function fetchExchangeRate() {

    if (!amount) return

    const data = await ExchangeRateApi(fromCurrency)

    const rate = data.rates[toCurrency]
    setExchangeRate(rate)

    const convertAmount = convertCurrency(amount, rate)
    setResult(convertAmount)

    console.log(rate, convertAmount)
    
  }

  function swapCurrencies() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult('');

  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >

      <ScrollView style={styles.ScrollView}>

        <View style={styles.content}>

          <StatusBar style="light" />

          <View style={styles.Header}>
            <Text style={styles.title}> Convensor de Moedas </Text>
            <Text style={styles.subTitle}>
              Converta valores entre diferentes moedas
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.lable}>De: </Text>


            <View style={styles.currencyGrid}>


              {currencies.map(currency => (
                <Button
                  key={currency.code}
                  variant="primary"
                  currency={currency}
                  onPress={() => setFromCurrency(currency.code)}
                  isSelected={fromCurrency === currency.code}
                />
              ))}


            </View>

            <Input label="Valor:" value={amount} onChangeText={setAmount}/>

            <TouchableOpacity onPress={swapCurrencies} style={styles.swapButton}>
              <Text style={styles.swapButtonText}>
                ↑↓
              </Text>
            </TouchableOpacity>

            <Text style={styles.lable}>
              Para:
            </Text>
            <View style={styles.currencyGrid}>

              {currencies.map(currency => (
                <Button
                  key={currency.code}
                  variant="secondary"
                  currency={currency}
                  onPress={() => setToCurrency(currency.code)}
                  isSelected={toCurrency === currency.code}
                />
              ))}

            </View>
          </View>

          <TouchableOpacity
            onPress={fetchExchangeRate}
            style={[
              styles.converterButton,
              !amount && styles.convertButtonDisabled
            ]}
            disabled={!amount}
          >
            <Text style={styles.swapButtonText}>
              Converter
            </Text>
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
};
