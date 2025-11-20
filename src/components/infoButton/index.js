import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, StyleSheet } from "react-native";
import { currencies } from "../../constants/currencies";

export default function InfoButton() {
    const [visible, setVisible] = useState(false);

    return (
        <View style={styles.container}>
            {/* Botão de info */}
            <TouchableOpacity
                style={styles.infoButton}
                onPress={() => setVisible(true)}
            >
                <Text style={styles.infoText}>i</Text>
            </TouchableOpacity>

            {/* Modal de informações */}
            <Modal
                visible={visible}
                transparent
                animationType="fade" // ou "slide"
                onRequestClose={() => setVisible(false)} // Android back button
            >
                <View style={styles.backdrop}>
                    <View style={styles.card}>
                        <Text style={styles.title}>Informações</Text>

                        {currencies.map(c => (
                            <Text
                                style={styles.item}
                                key={c.code}>
                                {c.code} - {c.name}
                            </Text>
                        ))}

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setVisible(false)}
                        >
                            <Text style={styles.closeText}>Fechar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

// Estilos
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "flex-end",
    },
    infoButton: {
        width: 20,
        height: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#FFDEAD",
        justifyContent: "center",
        alignItems: "center",
    },
    infoText: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#FFDEAD",
    },
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },
    card: {
        width: "80%",
        backgroundColor: "#334155",
        borderRadius: 12,
        padding: 16,
        elevation: 5, // sombra Android
        shadowColor: "#000", // sombra iOS
        shadowOpacity: 0.2,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
        color: '#fff'
    },
    item: {
        fontSize: 14,
        marginBottom: 4,
        color: '#fff'
    },
    closeButton: {
        marginTop: 12,
        alignSelf: "flex-end",
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: "#007AFF",
    },
    closeText: {
        color: "#fff",
        fontWeight: "600",
    },
});
