import colors from '@/assets/colors/colors'
import { StyleSheet, TouchableOpacity } from 'react-native'
export function Icons({ PIcon, color, weight, size }) {
    return (
        <TouchableOpacity style={styles.iconsWrapper}>
            <PIcon size={size ? size : 24} color={color ? color : "black"} weight={weight ? weight : "regular"} />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    iconsWrapper: {
        padding: 6,
        backgroundColor: colors.tabGrey,
        borderRadius: 12,
    },
})