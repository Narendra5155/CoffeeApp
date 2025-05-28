import colors from "@/assets/colors/colors";
import { Divider } from "@/components/Divider";
import { DummyElement } from "@/components/DummyElement";
import { HeaderBar } from "@/components/HeaderBar";
import { Icons } from "@/components/Icons";
import { ReadMoreText } from "@/components/ReadMoreText";
import { SizeTab } from "@/components/SizeTab";
import coffeeData from "@/data/coffeeCardData";
import { useLocalSearchParams } from "expo-router";
import {
    BatteryVerticalFull,
    CoffeeBean,
    Heart,
    PersonSimpleBike,
    Star
} from "phosphor-react-native";
import { useEffect, useRef, useState } from "react";
import {
    Image,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSharedState } from "../components/SharedContextProvider";




export default function Details() {

    const [ favouritePreferenes, setFavouritePrefernces ] = useSharedState();
    
    console.log(favouritePreferenes);
    const params = useLocalSearchParams();
    const id = useRef(parseInt(params.id, 10))
    const isMounted = useRef(false)
    const product =useRef(coffeeData.find((items) => items.id === id.current))
    const [size, setSize] = useState(null)
    const [favourite, setFavourite] = useState(null)



    useEffect(() => {
        const isPresent = favouritePreferenes.includes(id.current)
        setFavourite(prev=>prev!==isPresent?isPresent:prev)

    }, [favouritePreferenes])


    useEffect(() => {

        if (!isMounted.current) {
            isMounted.current = true
            return
        }
        setFavouritePrefernces(prev => {
            const isIn = prev.includes(id.current)
            if (!isIn && favourite)
                return [...prev, id.current]
            else if (isIn && !favourite)
                return prev.filter(item => item !== id.current)
            else
                return prev
        }
        )
    }, [setFavouritePrefernces,favourite])
    return (
        <>
            <StatusBar
                hidden={false}
                barStyle={'dark-content'}
                translucent={true}
                backgroundColor={colors.secondary}
            />
            <SafeAreaView
                style={styles.contentWrapper}>

                {/* HeaderBar */}
                <HeaderBar label={"Details"} RIcon={Heart} state={favourite} setState={setFavourite} />


                <ScrollView showsVerticalScrollIndicator={false}>

                    {/* Image */}

                    <View style={styles.imageWrapper}>
                        <Image source={product.current.image} style={styles.productImage} />
                    </View>

                    {/* ShortSummary */}

                    <View style={styles.shortDetailsWrapper}>
                        <View style={styles.shortDetailsTextWrapper}>
                            <Text style={styles.shortDetailsName}>{product.current.name}</Text>
                            <Text style={styles.shortDetailsType}>Ice/Hot</Text>
                            <View style={styles.shortDetailsRatingWrapper}>
                                <Star size={20} color={colors.yellow} weight="fill" />
                                <Text style={styles.shortDetailsRating}>{product.current.rating}</Text>
                                <Text style={styles.shortDetailsReviews}>{"(" + product.current.numberOfReviews + ")"}</Text>
                            </View>
                        </View>

                        <View style={styles.iconsBoxWrapper}>
                            <Icons PIcon={PersonSimpleBike} size={32} color={colors.primary} weight="fill" />
                            <Icons PIcon={CoffeeBean} size={32} color={colors.primary} weight="fill" />
                            <Icons PIcon={BatteryVerticalFull} size={32} color={colors.primary} weight="fill" />
                        </View>
                    </View>

                    <Divider />

                    {/* Description */}

                    <View style={styles.descriptionWrapper}>
                        <Text style={styles.descriptionHeading}>Description</Text>
                        <ReadMoreText
                            textStyle={styles.descriptionText}
                            linkStyle={styles.descriptionMore}
                            text={product.current.description} />
                    </View>

                    {/* Size Selection */}


                    <View style={styles.sizeBox}>
                        <Text style={styles.descriptionHeading}>Size</Text>
                        <View style={styles.sizeWrapper}>
                            <SizeTab label={'S'} focused={size === 'S'} onPress={setSize} />
                            <SizeTab label={'M'} focused={size === 'M'} onPress={setSize} />
                            <SizeTab label={'L'} focused={size === 'L'} onPress={setSize} />
                        </View>
                    </View>
                    {/* <View style={{ height: 118 }}></View> */}
                    <DummyElement />
                </ScrollView>
            </SafeAreaView >

            {/* Price Section */}

            <View style={styles.bottomBarWrapper}>
                <View style={styles.costWrapper}>
                    <Text style={styles.costHeading}>Price</Text>
                    <Text style={styles.costMoney}>₹ {product.current.price}</Text>
                </View>
                <View style={styles.buyButtonWrapper}>
                    <Text style={styles.buyButtonText}>Buy Now</Text>
                </View>
            </View>
        </>

    )
}

const styles = StyleSheet.create({
    contentWrapper: {
        flex: 1,
        paddingHorizontal: 24,
    },
    imageWrapper: {
        borderRadius: 16,
        marginTop: 24,
        marginBottom: 16,
        overflow: "hidden",
    },
    productImage: {
        width: "100%",
        height: 202,
    },
    shortDetailsWrapper: {
        flexDirection: "row",
        marginBottom: 16,
        justifyContent: "space-between"
    },
    shortDetailsTextWrapper: {
        width: "50%",
    },
    shortDetailsName: {
        fontFamily: "SoraSemiBold",
        fontSize: 20,
    },
    shortDetailsType: {
        fontFamily: "SoraRegular",
        fontSize: 12,
        color: colors.textGrey,
        marginTop: 4,
    },
    shortDetailsRatingWrapper: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 16,
    },
    shortDetailsRating: {
        fontFamily: "SoraSemiBold",
        fontSize: 16,
        textAlignVertical: "center",
        marginHorizontal: 4,
    },
    shortDetailsReviews: {
        fontFamily: "SoraRegular",
        fontSize: 12,
        color: colors.textGrey,
    },
    iconsBoxWrapper: {
        flexDirection: 'row',
        alignItems: "center",
        gap: 12,
    },
    descriptionWrapper: {
        gap: 8,
        marginTop: 16,
    },
    descriptionHeading: {
        fontFamily: "SoraSemiBold",
        fontSize: 16,
    },
    descriptionText: {
        fontFamily: "SoraLight",
        fontSize: 14,
        color: colors.textGrey,
    },
    descriptionMore: {
        fontFamily: "SoraSemiBold",
        fontSize: 14,
        color: colors.primary,

    },
    sizeBox: {
        marginTop: 24,
    },
    sizeWrapper: {
        marginTop: 16,
        flexDirection: "row",
        justifyContent: "space-evenly",
        gap: 16,
    },
    bottomBarWrapper: {
        position: "absolute",
        bottom: 0,
        left: 0,
        // height:118,
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 46,
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "white",
        width: "100%",
        gap: 34,
        borderTopRightRadius: 16,
        borderTopLeftRadius: 16,
        elevation: 10
    },
    costWrapper: {
        gap: 4,

    },
    costHeading: {
        fontFamily: "SoraRegular",
        fontSize: 14,
        color: colors.textGrey,
    },
    costMoney: {
        fontFamily: "SoraSemiBold",
        fontSize: 18,
        color: colors.primary,
    },
    buyButtonWrapper: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: colors.primary,
        flex: 1,
        borderRadius: 16,
        alignItems: "center"
    },
    buyButtonText: {
        fontFamily: "SoraSemiBold",
        fontSize: 16,
        color: "white",

    },


})