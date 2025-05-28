import colors from '@/assets/colors/colors';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

export function BannerAd() {
    return (
        <ImageBackground
            source={require("@/assets/images/bannerAd.png")}
            style={styles.bannerAdd}
            borderRadius={16}
            resizeMode="stretch">
                <View style={styles.promoHeadingWrapper}>
                    <Text style={styles.promoHeading}>Promo</Text>
                </View>
                <View style={styles.promoDetailsWrapper}>
                    <Text style={styles.promoDetailsText}>Buy one get</Text>
                    <View style={styles.promoDetailsBlackBox}></View>
                </View>
                <View style={styles.promoDetailsWrapper}>
                    <Text style={styles.promoDetailsText}>one FREE</Text>
                    <View style={styles.promoDetailsBlackBox}></View>
                </View>
        </ImageBackground>
    )
}
const styles = StyleSheet.create({
    bannerAdd: {
        // height: 150,
        borderRadius: 16,
        paddingVertical: 13,
        paddingHorizontal: 24,
        alignItems:"baseline"
    },
    promoWrapper: {
        width: "50%",
        alignItems: "baseline",
        borderRadius: 8
    },
    promoHeadingWrapper: {
        backgroundColor: colors.red,
        borderRadius:8,
        paddingHorizontal: 6,
        paddingVertical: 4,
    },
    promoHeading: {
        fontFamily: "SoraSemiBold",
        fontSize: 14,
        color: colors.textWhite,
    },
    promoDetailsWrapper: {
        // overflow: "visible",
        paddingLeft: 10,
        alignItems:"baseline"
    },
    promoDetailsText: {
        fontFamily: "SoraSemiBold",
        fontSize: 32,
        color: colors.textWhite,
        textAlignVertical: "top",
        zIndex: 1,
    },
    promoDetailsBlackBox: {
        height: "50%",
        // borderWidth: 1,
        position: "absolute",
        left: 0,
        bottom: 0,
        backgroundColor: colors.blackMedium,
        width: "50%",
        zIndex:0
    }
})