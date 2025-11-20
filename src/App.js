import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CurrencyButton } from './components/currencyButton/index'
import { style } from './App.styles'
import { currencies } from '../src/constants/currencies'
import { Input } from './components/input/index'
import { DefaultButton } from '../src/components/defaultButton/index'
import InfoButton from './components/infoButton';

export default function App() {
  return (
    <SafeAreaProvider>
      <KeyboardAvoidingView
        style={style.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

        <SafeAreaView style={style.content}>
          <ScrollView style={style.scrollView}>
            <StatusBar style="light" />

            <View style={style.header}>
              <Text style={[style.title,]}>Conversor de Moedas</Text>
              <Text style={style.subTitle}>Converta valores entre diferentes moedas</Text>
            </View>

            <View style={style.card}>
              <InfoButton style={style.infoText} />
              <Text style={style.label}>De:</Text>
              <View style={style.currencyGrid}>
                {currencies.map(c => (
                  <CurrencyButton variant='primary'
                    key={c.code}
                    currency={c}
                  />
                ))}
              </View>

              <Input label='Valor:' />

              <DefaultButton
                label='↑↓'
                variant='secundary'
              />

              <Text style={style.label}>Para:</Text>
              <View style={style.currencyGrid}>
                {currencies.map(c => (
                  <CurrencyButton variant='secundary'
                    key={c.code}
                    currency={c}
                  />
                ))}
              </View>

            </View>

          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView >
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  contador: {
    fontSize: 20,
    marginBottom: 10,
  },
});
