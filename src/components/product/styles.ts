import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 30,
        width: "50%",
        margin: 2,
        borderRadius: 5,
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.4)"
    },
    name: {
        fontSize: 16,
        fontFamily: "Poppins-bold"
    },
    price: {
        fontSize: 18,
        fontFamily: "Poppins-bold"
    },
    img: {
        alignSelf: "center",
        width: 100,
        height: 100,
        marginBottom: 5
    }
});

export default styles;