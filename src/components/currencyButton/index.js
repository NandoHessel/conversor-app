import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { styles } from './styles'

export function CurrencyButton({ variant = 'primary', onPress, currency }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.button,
                variant === 'primary' ? styles.buttonPrimary : styles.buttonSecundary
            ]}>
            <Text style={styles.buttoText}>
                {currency.code}
            </Text>
        </TouchableOpacity>
    );
}