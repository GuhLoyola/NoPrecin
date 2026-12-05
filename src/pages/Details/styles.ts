import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    title: {
        fontFamily: "Poppins-bold",
        fontSize: 30
    },
    img: {
        width: 300,
        height: 400,
        alignSelf: "center"
    },
    price: {
        fontFamily: "Poppins-bold",
        fontSize: 30
    },
    description: {
        fontFamily: "Poppins-regular",
        fontSize: 18
    },
    container_btn: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 30,
        gap: 30
    },
    container_modal: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.4)"
    },
    content_modal: {
        backgroundColor: "#F5F5F5",
        width: "90%",
        padding: 20,
        borderRadius: 8
    },
    title_modal: {
        fontFamily: "Poppins-bold",
        fontSize: 18
    },
    text_modal: {
        fontFamily: "Poppins-regular",
        fontSize: 18,
        marginTop: 5
    },
    container_btns: {
        flexDirection: "row",
        justifyContent: "space-between"
    },
    container_yes_button: {
        backgroundColor: "#27AE60",
        paddingHorizontal: 30,
        paddingVertical: 5,
        borderRadius: 8,
        marginTop: 20,
        justifyContent: "center",
        alignItems: "center"
    },
    yes_button_text: {
        fontFamily: "Poppins-regular",
        fontSize: 18,
        color: "#fff"
    },
    container_no_button: {
        borderWidth: 1,
        paddingHorizontal: 30,
        paddingVertical: 5,
        borderRadius: 8,
        marginTop: 20
    },
    no_button_text: {
        fontFamily: "Poppins-regular",
        fontSize: 18,
        color: "#000"
    },
    loading_container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
});

export default styles;