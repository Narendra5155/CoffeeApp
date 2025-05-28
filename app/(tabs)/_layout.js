import { Tabs } from "expo-router";
import {
    Bag,
    Bell,
    Heart,
    House
} from 'phosphor-react-native';
import { StyleSheet, Text, View } from "react-native";
import colors from "../../assets/colors/colors";
import { useSharedState } from "../../components/SharedContextProvider";

function Indicator({ color, focused }) {
    return <View style={{
        marginTop: 6,
        marginHorizontal: 7,
        height: 5,
        backgroundColor: focused ? color : "transparent",
        borderRadius: 18,
    }}>
    </View>
}


export default function Layout() {

    const [favouritePreferenes] = useSharedState();
    return (
        <Tabs screenOptions={{
            tabBarStyle: styles.tabBarStyle,
            tabBarActiveTintColor: colors.primary,
            tabBarShowLabel: false,

        }}

        >
            <Tabs.Screen name="home" options={{
                headerShown: false,
                tabBarIcon: ({ focused, color }) => (
                    <View>
                        <House size={24} color={color} weight={focused ? "fill" : "regular"} />
                        <Indicator color={color} focused={focused} />
                    </View>
                ),
            }} />
            <Tabs.Screen name="favourite" options={{
                headerShown: false,
                tabBarIcon: ({ focused, color }) => (
                    <View>
                        
                            <Heart size={24} color={color} weight={focused ? "fill" : "regular"} />
                            <Text>{favouritePreferenes.length}</Text>
                   


                        <Indicator color={color} focused={focused} />

                    </View>
                ),

            }} />
            <Tabs.Screen name="shopping" options={{
                headerShown: false,
                tabBarIcon: ({ focused, color }) => (
                    <View>
                        <Bag size={24} color={color} weight={focused ? "fill" : "regular"} />
                        <Indicator color={color} focused={focused} />

                    </View>
                )
            }} />
            <Tabs.Screen name="notification" options={{
                headerShown: false,
                tabBarIcon: ({ focused, color }) => (
                    <View>
                        <Bell size={24} color={color} weight={focused ? "fill" : "regular"} />
                        <Indicator color={color} focused={focused} />

                    </View>
                )
            }} />

        </Tabs>
    )
}

const styles = StyleSheet.create({
    tabBarStyle: {
        // height: 99,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 12,
        position: "absolute",
        bottom: 25,
        marginHorizontal: 20,
        borderRadius: 24
    }
})