import { FlatList, TouchableOpacity, View } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect, useNavigation, type NavigationProp } from "@react-navigation/native";
import Loading from "../../components/loading";
import styles from "./styles";
import axios from "axios";
import { ProductDTO } from "../../dtos/ProductDTO";
import Product from "../../components/product";
import AntDesign from "@react-native-vector-icons/ant-design/static";

export default function Home() {

    const [products, setProducts] = useState<ProductDTO[]>([]);

    const navigation = useNavigation<NavigationProp<{ Form: any }>>()


    const [isLoading, setIsLoading] = useState(false);


    async function getProdutos() {
        setIsLoading(true);
        try {
            const response = await axios.get('https://dummyjson.com/products');
            setProducts(response.data.products);
        } catch (error) {

        } finally {
            setIsLoading(false);
        }
    }

    useFocusEffect(useCallback(() => {
        getProdutos();
    }, []))

    return (
        <View style={{ flex: 1 }}>
            {isLoading ? (
                <View style={styles.loading_container}>
                    <Loading />
                </View>
            ) : (
                <FlatList data={products} keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => <Product item={item} />} numColumns={2} />
            )}

            <TouchableOpacity style={styles.float_btn} onPress={() => navigation.navigate("Form")}>
                <AntDesign name="plus" size={24} color="#fff" />
            </TouchableOpacity>
        </View>
    )
}