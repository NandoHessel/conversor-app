import { StyleSheet, Dimensions } from "react-native";
import { colors } from '../src/styles/colors'


export const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    scrollView: {
        flexGrow: 1
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 20
    },
    header: {
        marginBottom: 32,
        alignItems: "center",
        justifyContent: "center"
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: colors.text,
        marginBottom: 8,

    },
    subTitle: {
        color: colors.textSecondary,
        fontSize: 16
    },
    card: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 24,
        marginBottom: 24
    },
    label: {
        color: colors.textSecondary,
        marginBottom: 8
    },
    currencyGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginHorizontal: -4,
        marginBottom: 16,
        alignItems: "center",
        justifyContent: "center"
    },
    infoText: {
        alignItems: "flex-end",
        justifyContent: "flex-end"
    }

})