// src/components/input/index.js
import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { style } from './styles'
import { colors } from '../../styles/colors';

export function Input({ label, value, onChangeText, ...rest }) {
    return (
        <View style={style.container}>
            <Text style={style.label}>{label}</Text>

            <TextInput
                style={style.input}
                placeholder="0.00"
                placeholderTextColor={colors.textSecondary}
                value={value}
                onChangeText={onChangeText}
                keyboardType="numeric"
                {...rest}
            />
        </View>
    );
}
