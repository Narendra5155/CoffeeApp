import colors from "@/assets/colors/colors";
import { BannerAd } from "@/components/BannerAd";
import { CoffeeCard } from "@/components/CoffeeCard";
import { DummyElement } from "@/components/DummyElement";
import { FilterTab } from "@/components/FilterTab";
import LocationDataBar from "@/components/LocationDataBar";
import { SearchBar } from "@/components/SearchBar";
import coffeeData from "@/data/coffeeCardData";
import coffeeTypes from '@/data/coffeeTypes';
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";


export default function HomePage() {
    const [selectedFilters, setSelectedFilters] = useState(coffeeTypes);
    const [coffeeDisplayData, setCoffeeDisplayData] = useState(coffeeData);

    const handleSelect = (name) => {
        // console.log("handleSelect called with paramenter : "+name)
        if (name === 'All Coffee') {
            setSelectedFilters(prev =>
                prev.map(items => items.name === 'All Coffee' ? { ...items, selected: !items.selected } : { ...items, selected: false })
            )
        } else {
            setSelectedFilters(prev =>
                prev.map(items =>
                    items.name === 'All Coffee' ? { ...items, selected: false } :
                        items.name === name ? { ...items, selected: !items.selected } : items
                )
            )
        }
    }

    const filterData = () => {

        // console.log(selectedFilters)
        if (selectedFilters.find(fl => fl.name === 'All Coffee').selected === true) {
            setCoffeeDisplayData(coffeeData)
            // console.log("Coffee Disappeared")
        }
        else {
            setCoffeeDisplayData(coffeeData.filter((item) => {
                const result = selectedFilters.find(f => f.name === item.type && f.selected === true)
                // console.log(result)
                return result && result.selected
            }))
        }
    }

    useEffect(filterData, [selectedFilters])

    return (
        <>
            <StatusBar hidden={true} translucent={true} barStyle={'light-content'}  />
            <ScrollView style={styles.contentWrapper} contentContainerStyle={{ gap: 24 }}>
                <View style={styles.topContentWrapper}>
                    <LinearGradient colors={[colors.blackDark, colors.blackLight]} start={{ x: 1, y: 0 }} end={{ x: 0, y: 1 }} style={styles.topSquare} />
                    <LocationDataBar />
                    <SearchBar />
                    <BannerAd />
                </View>
                <ScrollView horizontal={true} contentContainerStyle={{ gap: 16 }} showsHorizontalScrollIndicator={false} style={{ paddingHorizontal: 8 }}>
                    {
                        selectedFilters.map(({ name, selected }, index) =>
                            <FilterTab selected={selected} name={name} onPress={handleSelect} key={index} />
                        )
                    }
                </ScrollView>
                <View style={styles.cardContainer}>
                    {
                        coffeeDisplayData.map((items, index) => <CoffeeCard item={items} key={index} />)
                    }


                </View>
                <DummyElement />
            </ScrollView>

        </>
    )
}
const styles = StyleSheet.create({
    topContentWrapper: {
        paddingHorizontal: 24,
        paddingTop: 50,
        gap: 24,
    },
    topSquare: {
        height: 280,
        position: "absolute",
        left: 0,
        top: 0,
        width: "150%"
    },
    cardContainer: {
        flexDirection: "row",
        flexGrow: 1,
        flexWrap: "wrap",
        justifyContent: "space-evenly",
        width: "100%",
        gap: 10,
    },

})