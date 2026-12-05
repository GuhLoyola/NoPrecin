import { ActivityIndicator, Text, View } from "react-native";
import styles from "./styles";

export default function Loading() {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" />
            <Text style={styles.text}>Carregando...</Text>
        </View>
    );
}