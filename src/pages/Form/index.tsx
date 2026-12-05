import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Formik } from 'formik'
import * as Yup from 'yup'
import { useState } from "react";
import { ProductDTO } from "../../dtos/ProductDTO";

type Values = {
    nome: string;
    preco: string;
    descricao: string;
    urlImagem: string;
}

const schema = Yup.object().shape({
    nome: Yup.string().required("O nome é obrigatório"),
    preco: Yup.number().typeError("Informe um valor válido").required("O preço é obrigatório"),
    urlImagem: Yup.string().required("A URL da imagem é obrigatória"),
    descricao: Yup.string().required("A descrição é obrigatória"),
});

export default function Form() {

    const navigation = useNavigation();

    const [isLoading, setIsLoading] = useState(false);

    const { params } = useRoute<any>();

    const productEdit: ProductDTO | undefined = params?.productEdit;

    const isEditing = !!productEdit;

    async function saveProduct(values: Values) {
        setIsLoading(true);

        const data = {
            title: values.nome,
            price: Number(values.preco),
            description: values.descricao,
            thumbnail: values.urlImagem
        };

        try {
            if (productEdit) {
                await axios.put(`https://dummyjson.com/products/${productEdit.id}`, data);
            } else {
                await axios.post("https://dummyjson.com/products/add", data);
            }

            navigation.goBack();

        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <View style={{ flex: 1 }}>

            <Text style={styles.title}>
                {isEditing ? "Editar" : "Criar"} Produto
            </Text>

            <Formik<Values>
                initialValues={{
                    nome: productEdit?.title ?? "",
                    preco: productEdit?.price?.toString() ?? "",
                    descricao: productEdit?.description ?? "",
                    urlImagem: productEdit?.thumbnail ?? ""
                }}
                onSubmit={saveProduct}
                validationSchema={schema}
                enableReinitialize
            >
                {({
                    handleChange,
                    handleBlur,
                    values,
                    handleSubmit,
                    errors,
                    touched
                }) => (
                    <>
                        <View style={{ flex: 1 }}>
                            <ScrollView style={{ flex: 1 }}>

                                <View>
                                    <View style={styles.container_input}>
                                        <Text style={styles.label}>Nome</Text>

                                        <TextInput
                                            value={values.nome}
                                            onChangeText={handleChange("nome")}
                                            onBlur={handleBlur("nome")}
                                            style={styles.input}
                                            placeholder="Nome do produto"
                                        />
                                    </View>

                                    {errors.nome && touched.nome ? (
                                        <Text style={{
                                            color: "red",
                                            marginLeft: 5,
                                            marginTop: -15,
                                            marginBottom: 20
                                        }}>
                                            {errors.nome}
                                        </Text>
                                    ) : null}
                                </View>

                                <View>
                                    <View style={styles.container_input}>
                                        <Text style={styles.label}>Preço</Text>

                                        <TextInput
                                            value={values.preco}
                                            onChangeText={handleChange("preco")}
                                            onBlur={handleBlur("preco")}
                                            style={styles.input}
                                            placeholder="Preço do produto"
                                            keyboardType="decimal-pad"
                                        />
                                    </View>

                                    {errors.preco && touched.preco ? (
                                        <Text style={{
                                            color: "red",
                                            marginLeft: 5,
                                            marginTop: -15,
                                            marginBottom: 20
                                        }}>
                                            {errors.preco}
                                        </Text>
                                    ) : null}
                                </View>

                                <View>
                                    <View style={styles.container_input}>
                                        <Text style={styles.label}>
                                            URL da imagem
                                        </Text>

                                        <TextInput
                                            value={values.urlImagem}
                                            onChangeText={handleChange("urlImagem")}
                                            onBlur={handleBlur("urlImagem")}
                                            style={styles.input}
                                            placeholder="Imagem do produto"
                                            autoCapitalize="none"
                                            keyboardType="url"
                                        />
                                    </View>

                                    {errors.urlImagem && touched.urlImagem ? (
                                        <Text style={{
                                            color: "red",
                                            marginLeft: 5,
                                            marginTop: -15,
                                            marginBottom: 20
                                        }}>
                                            {errors.urlImagem}
                                        </Text>
                                    ) : null}
                                </View>

                                {/* Descrição */}
                                <View>
                                    <View style={styles.container_input}>
                                        <Text style={styles.label}>
                                            Descrição
                                        </Text>

                                        <TextInput
                                            value={values.descricao}
                                            onChangeText={handleChange("descricao")}
                                            onBlur={handleBlur("descricao")}
                                            style={styles.input}
                                            placeholder="Descrição do produto"
                                            multiline
                                        />
                                    </View>

                                    {errors.descricao && touched.descricao ? (
                                        <Text style={{
                                            color: "red",
                                            marginLeft: 5,
                                            marginTop: -15,
                                            marginBottom: 20
                                        }}>
                                            {errors.descricao}
                                        </Text>
                                    ) : null}
                                </View>

                            </ScrollView>
                        </View>

                        <SafeAreaView>
                            <TouchableOpacity
                                style={styles.btn}
                                onPress={() => handleSubmit()}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <ActivityIndicator
                                        size="small"
                                        color="#fff"
                                    />
                                ) : (
                                    <Text style={styles.text_btn}>
                                        {isEditing ? "Salvar" : "Cadastrar"}
                                    </Text>
                                )}
                            </TouchableOpacity>
                        </SafeAreaView>
                    </>
                )}
            </Formik>
        </View>
    )
}