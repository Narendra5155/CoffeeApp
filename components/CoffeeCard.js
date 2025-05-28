import { router } from "expo-router";
import { Plus, Star } from "phosphor-react-native";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../assets/colors/colors";

export function CoffeeCard({ item }) {

    const handlePress = () => {
        router.push({
            pathname: '/details',
            params:{id:item.id}
        })
        // router.navigate('/details',{id:item.id})
    }
    return (
        <TouchableOpacity style={styles.cardWrapper} onPress={handlePress}>
            <View style={styles.imageWrapper}>
                <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
                <View style={styles.cardRatingWrapper}>
                    <Star size={12} weight="fill" color={colors.yellow} />
                    <Text style={styles.cardRating}>{item.rating}</Text>
                </View>
            </View>
            <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.cardType}>{item.type}</Text>
            <View style={styles.priceWrapper}>
                <Text style={styles.cardPrice}>₹ {item.price}</Text>
                <View style={styles.priceButton}>
                    <Plus size={16} color="white" />
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    cardWrapper: {
        backgroundColor: "white",
        width: 156,
        height: 238,
        padding: 8,
        borderRadius: 12,
        gap: 7,
        elevation:5,
    },
    imageWrapper: {
        width: 140,
        height: 128,
        borderRadius: 12,
        overflow:"hidden"
    },
    cardImage: {
        width: "100%",
        height: "100%",
    },
    cardName: {
        fontFamily: "SoraSemiBold",
        fontSize: 16,

    },
    cardType: {
        fontFamily: "SoraRegular",
        fontSize: 12,
        color: colors.textGrey
    },
    priceWrapper: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    cardPrice: {
        fontFamily: "SoraSemiBold",
        fontSize: 18,
    },
    priceButton: {
        backgroundColor: colors.primary,
        padding: 8,
        borderRadius: 8
    },
    cardRatingWrapper: {
        padding: 8,
        borderTopRightRadius: 12,
        borderBottomLeftRadius: 24,
        position: "absolute",
        top: 0,
        right: 0,
        flexDirection: "row",
        gap: 4,
        backgroundColor:"rgba(0,0,0,0.4)"
    },
    cardRating: {
        fontFamily: "SoraSemiBold",
        fontSize: 8,
        color:"white"
    },

})