import { CaretDown } from 'phosphor-react-native';
import { StyleSheet, Text, View } from 'react-native';

import colors from '@/assets/colors/colors';

export default function LocationDataBar() {
    return (
        <View style={styles.locationWrapper}>
            <Text style={styles.locationHeading}>Location</Text>
            <View style={styles.locationDataWrapper}>
                <Text style={styles.locationData}>Moradabad,UtterPradesh</Text>
                <CaretDown size={14} color={colors.textWhite} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    locationWrapper: {
        gap: 8,
    },
    locationHeading: {
        fontFamily: "SoraRegular",
        fontSize: 12,
        letterSpacing: 1,
        color: colors.textGrey
    },
    locationDataWrapper: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4

    },
    locationData: {
        color: colors.textWhite,
        fontFamily: "SoraSemiBold",
        fontSize: 14

    },
})