import { router, useFocusEffect } from "expo-router";
import { Heart, Star } from "phosphor-react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../assets/colors/colors";
import { DummyElement } from "../../components/DummyElement";
import { useSharedState } from "../../components/SharedContextProvider";
import coffeeData from "../../data/coffeeCardData";


export function FavouriteListTab({ item, onRemove, onPress }) {
    const [heartFill, setHeartFill] = useState(true);
    function delayRemove() {
        setHeartFill(false);
        setTimeout(() => onRemove(item.id), 250);
    }

    return (
        <View style={styles.cardWrapper}>
            <TouchableOpacity style={styles.imageWrapper} onPress={() => onPress(item.id)}>
                <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
                <View style={styles.cardRatingWrapper}>
                    <Star size={12} color={colors.yellow} weight="fill" />
                    <Text style={styles.cardRating}>{item.rating}</Text>
                </View>
            </TouchableOpacity>
            <View style={styles.cardDetailsWrapper}>
                <Text style={styles.cardCoffeeName}>{item.name}</Text>
                <Text style={styles.cardCoffeeType}>{item.type}</Text>
                <TouchableOpacity style={styles.cardRemoveButton} onPress={delayRemove}>

                    <Heart size={24} color={heartFill ? colors.primary : "black"} weight={heartFill ? "fill" : "regular"} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export function FallOverPage({ text }) {
    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center"
        }}>
            <Text style={{
                fontFamily: "SoraRegular",
                fontSize: 20,
                color: colors.textGrey
            }}>{text}</Text>
        </View>

    )
}


export default function FavouritePage() {

    const isMounted = useRef(false);

    const [favouriteList, setFavouriteList] = useState([])
    const [favouritePreferenes, setFavouritePrefernces] = useSharedState();

    useFocusEffect(
        useCallback(() => {
            console.log("Mounted (focus)");

            const newList = coffeeData.filter((item) =>
                favouritePreferenes.includes(item.id)
            );
            setFavouriteList((prevList) => {
                const prevIds = prevList.map((item) => item.id).sort();
                const newIds = newList.map((item) => item.id).sort();
                const areSame = JSON.stringify(prevIds) === JSON.stringify(newIds);
                return areSame ? prevList : newList;
            });
        }, [favouritePreferenes])
    );

    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true;
            return;
        }

        console.log("Setting favouriteList");

        const newPrefs = favouriteList.map((item) => item.id);
        setFavouritePrefernces((prev) => {
            const areSame = JSON.stringify(prev.sort()) === JSON.stringify(newPrefs.sort());
            return areSame ? prev : newPrefs;
        });
    }, [favouriteList, setFavouritePrefernces]);

    const handlePress = (id) => {
        router.push({
            pathname: '/details',
            params: { id: id }
        })
    }

    const handleRemove = (id) => {
        setFavouriteList(prev => prev.filter(item => item.id !== id))
    }
    return (
        <>
            <StatusBar hidden={true} barStyle={'dark-content'} />
            <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.topHeadingWrapper}>
                    <Text style={styles.topHeadingText}>
                        Favourites
                    </Text>
                    <Heart size={36} color={favouriteList.length ? colors.primary : "black"} weight={favouriteList.length ? "fill" : "regular"} />
                </View>
                {
                    favouriteList.length > 0 &&
                    <ScrollView contentContainerStyle={styles.cardContainer} showsVerticalScrollIndicator={false}>

                        {
                            favouriteList.map((value, index) =>
                                <FavouriteListTab item={value} key={index.toString(10) + value.name + value.id.toString(10)} onPress={handlePress} onRemove={handleRemove} />
                            )

                        }
                        <DummyElement />
                    </ScrollView>
                    || <FallOverPage text="There are no Favourites" />
                }
            </SafeAreaView>
        </>
    )
}

const styles = StyleSheet.create({
    topHeadingWrapper: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 24,
        marginTop: 30,
        alignItems: "center"
    },
    topHeadingText: {
        fontFamily: "SoraSemiBold",
        fontSize: 30,
        color: colors.blackLight
    },
    cardContainer: {
        paddingHorizontal: 24,
        marginTop: 24,
        gap: 16,
    },
    cardWrapper: {
        flexDirection: 'row',
        height: 144,
        backgroundColor: 'white',
        elevation: 5,
        borderRadius: 12,
        padding: 8,
        gap: 7,
    },
    imageWrapper: {
        width: 140,
        height: 128,
        borderRadius: 12,
        overflow: "hidden"
    },
    cardImage: {
        width: "100%",
        height: "100%"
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
        backgroundColor: "rgba(0,0,0,0.4)"
    },
    cardRating: {
        fontFamily: "SoraSemiBold",
        fontSize: 8,
        color: "white"
    },
    cardDetailsWrapper: {
        gap: 5,
        flex: 1
    },
    cardCoffeeName: {
        fontFamily: "SoraSemiBold",
        fontSize: 16,

    },
    cardCoffeeType: {
        fontFamily: "SoraRegular",
        fontSize: 12,
        color: colors.textGrey
    },
    cardRemoveButton: {
        position: "absolute",
        bottom: 10,
        right: 10
    },
})