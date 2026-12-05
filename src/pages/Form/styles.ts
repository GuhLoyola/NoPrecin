import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    title: {
        fontFamily: "Poppins-bold",
        fontSize: 25,
        marginBottom: 20,
        marginLeft: 10,
        marginTop: 10
    },
    container_input: {
        borderBottomWidth: 1,
        borderBottomColor: "#000",
        marginHorizontal: 10,
        marginBottom: 20
    },
    label: {
        fontFamily: "Poppins-regular",
        fontSize: 14
    },
    input: {
        height: 50,
        fontFamily: "Poppins-regular",
        fontSize: 18
    },
    btn: {
        backgroundColor: "#5946b2",
        marginHorizontal: 10,
        height: 45,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center"
    },
    text_btn: {
        color: "#fff",
        fontFamily: "Poppins-bold",
        fontSize: 20
    }

})

export default styles;