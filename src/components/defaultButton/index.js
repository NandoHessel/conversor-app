
import {
    TouchableOpacity,
    Text,
} from "react-native"
import { styles } from "./styles"

export function DefaultButton({ label, onPress }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={styles.swapButton}>
            <Text style={styles.swapButtonText}>
                {label}
            </Text>
        </ TouchableOpacity>
    )
}