import { ProductDTO } from "../../dtos/ProductDTO";
import { useNavigation } from "@react-navigation/native";
import { Image, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";

type Props = {
    item: ProductDTO
}

type Nav = {
    navigate: (route: string, params?: { id: number }) => void
};

export default function Product(props: Props) {


    const navigation = useNavigation<Nav>();

    function navegar() {
        navigation.navigate("Details", { id: props.item.id });
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={navegar}>
                <Image style={styles.img} source={{ uri: props.item.thumbnail }} />
                <Text style={styles.name}>{props.item.title}</Text>
                <Text style={styles.price}>R$ {props.item.price}</Text>
            </TouchableOpacity>
        </View>
    )
}