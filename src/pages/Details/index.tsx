import { ActivityIndicator, Image, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect, useNavigation, useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProductDTO } from "../../dtos/ProductDTO";
import { AntDesign } from '@react-native-vector-icons/ant-design'
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6'
import axios from "axios";
import styles from "./styles";
import Loading from "../../components/loading";


type Nav = {
    navigate: (route: String, obj: { productEdit: ProductDTO }) => void;
    goBack: () => void;
}

export default function Details() {

    const navigation = useNavigation<Nav>();

    const { params } = useRoute<any>();

    const [product, setProduct] = useState<ProductDTO>({} as ProductDTO)

    const [visibilidadeModal, setVisibilidadeModal] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    async function getProductDetails(id: number) {
        setIsLoading(true);

        try {
            const response = await axios.get(`https://dummyjson.com/products/${id}`);

            setProduct(response.data);

        } catch (error) {
            console.error("Erro ao buscar produto:", error);
        } finally {
            setIsLoading(false);
        }
    }

    async function removeProduct() {

        setIsLoading(true);

        try {
            await axios.delete(`https://dummyjson.com/products/${params.id}`)

            setVisibilidadeModal(false);
            navigation.goBack();
        } catch (error) {


        } finally {
            setIsLoading(false);
        }
    }

    useFocusEffect(
        useCallback(() => {
            if (params?.id != null) {
                getProductDetails(params.id);
            }
        }, [params?.id])
    );

    return (

        <View style={{ flex: 1 }}>
            {
                isLoading ? (
                    <View style={styles.loading_container}>
                        <Loading />
                    </View>
                ) : (
                    <SafeAreaView style={{ flex: 1 }}>
                        <ScrollView style={{ flex: 1 }}>

                            <View style={{ padding: 20 }}>
                                <Text style={styles.title}>{product.title}</Text>

                                <Image
                                    resizeMode="contain"
                                    style={styles.img}
                                    source={{ uri: product.thumbnail }} />

                                <Text style={styles.price}>R$ {product.price}</Text>
                                <Text>{product.description}</Text>

                                <View style={styles.container_btn}>
                                    <TouchableOpacity onPress={() => navigation.navigate("Form", { productEdit: product })}>
                                        <AntDesign name="edit" size={34} color="#27AE60" />
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => setVisibilidadeModal(true)}>
                                        <FontAwesome6 name="trash" size={34} color="#DC1919" iconStyle="solid" />
                                    </TouchableOpacity>
                                </View>

                            </View>
                        </ScrollView>
                    </SafeAreaView>
                )
            }

            <Modal transparent visible={visibilidadeModal}>
                <View style={styles.container_modal}>
                    <View style={styles.content_modal}>
                        <Text style={styles.title_modal}>Atenção</Text>
                        <Text style={styles.text_modal}>Deseja realmente excluir este item?</Text>

                        <View style={styles.container_btns}>
                            <TouchableOpacity onPress={removeProduct} style={styles.container_yes_button}>
                                {isLoading ? (
                                    <ActivityIndicator size="small" color="#fff" />
                                ) : (
                                    <Text style={styles.yes_button_text}>Sim</Text>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => setVisibilidadeModal(false)} style={styles.container_no_button}>
                                <Text style={styles.no_button_text}>Não</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal >
        </View >
    )
}