import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import colors from "../assets/colors/colors";


export default function HomePage() {
    return (
        <>
            <StatusBar hidden={true} />
            <View style={styles.contentWrapper}>

                <Image source={require("@/assets/images/6.png")} style={styles.image} />

                <LinearGradient
                    colors={["transparent", "black"]}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 0.1 }}
                    style={styles.bottomWrapper}>
                    <Text style={styles.bottomTitle}>Fall in Love with Coffee in Blissful Delight!</Text>
                    <Text style={styles.bottomGreeting}>Welcome to our cozy coffee corner, where every cup is a delightful for you.</Text>
                    <TouchableOpacity onPress={() => router.navigate('./home')}>
                        <View style={styles.bottomButtom}>
                            <Text style={styles.buttomButtomText}>Get Started</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
            </View>

        </>


    )
}

const styles = StyleSheet.create({
    contentWrapper: {
        flex: 1,
        backgroundColor: "black",
        
    },
    imageWrapper: {


    },
    image: {
        width: "100%",
        height: "66%"

    },
    bottomWrapper: {
        position: 'absolute',
        bottom: 0,
        height: 360,
        alignContent: "center",
        padding: 24
    },
    bottomTitle: {
        color: colors.white,
        textAlign: "center",
        fontFamily: "SoraSemiBold",
        fontSize: 32,
        lineHeight: "55"
    },
    bottomGreeting: {
        color: "#A2A2A2",
        textAlign: "center",
        fontFamily: "SoraRegular",
        fontSize: 14,
        letterSpacing: 1.5
    },
    bottomButtom: {
        marginTop: 32,
        backgroundColor: colors.primary,
        paddingHorizontal: 100,
        paddingVertical: 16,
        borderRadius: 16
    },
    buttomButtomText: {
        color: colors.white,
        textAlign: "center",
        fontFamily: "SoraSemiBold",
        fontSize: 16,
    },
})
