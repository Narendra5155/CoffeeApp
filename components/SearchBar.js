import colors from '@/assets/colors/colors';
import { MagnifyingGlass, SlidersHorizontal } from 'phosphor-react-native';
import { StyleSheet, Text, View } from 'react-native';

export function SearchBar() {
    return (
        <View style={styles.searchBarWrapper}>
            <View style={styles.searchBarTextWrapper}>
                <MagnifyingGlass size={20} color={colors.textWhite} />
                <Text style={styles.searchBarText}>Search Coffee</Text>
            </View>
            <View style={styles.searchFilterWrapper}>
                <SlidersHorizontal size={20} color={colors.textWhite} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    searchBarWrapper: {
        flexDirection: "row",
        gap: 16
    },
    searchBarTextWrapper: {
        backgroundColor: colors.blackMedium,
        flexDirection: "row",
        padding: 16,
        flex: 1,
        borderRadius: 12,
        gap: 8,
        alignItems: "center"
    },
    searchBarText: {
        fontFamily: "SoraRegular",
        fontSize: 14,
        color: colors.textGrey
    },
    searchFilterWrapper: {
        padding: 16,
        backgroundColor: colors.primary,
        borderRadius: 12
    },
})