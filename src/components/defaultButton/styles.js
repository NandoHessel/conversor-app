import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";


export const styles = StyleSheet.create({
    swapButton: {
        backgroundColor: '#334155',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 24
    },
    swapButtonText: {
        color: colors.text,
        textAlign: "center",
        fontSize: 24,
        fontWeight: "600"
    },
    buttonPrimary: {
        backgroundColor: colors.primary
    },
    buttonSecundary: {
        backgroundColor: colors.secondary
    },

})