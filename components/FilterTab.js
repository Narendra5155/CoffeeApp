import colors from '@/assets/colors/colors'
import { Text, TouchableOpacity, View } from 'react-native'

export function FilterTab({ name, selected, onPress }) {
    return (
        <TouchableOpacity onPress={() => onPress(name)}>

            <View style={{
                backgroundColor: selected ? colors.primary : colors.tabGrey,
                paddingVertical: 4,
                paddingHorizontal: 8,
                borderRadius: 6,
            }}>
                <Text style={{
                    fontFamily: selected ? "SoraSemiBold" : "SoraRegular",
                    color: selected ? "white" : "black",
                    fontSize: 14
                }}>{name}</Text>
            </View>
        </TouchableOpacity>
    )
}