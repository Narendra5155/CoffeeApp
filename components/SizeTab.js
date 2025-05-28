import colors from '@/assets/colors/colors'
import { Text, TouchableOpacity } from 'react-native'

export function SizeTab({ label, onPress, focused }) {
    return (
        <TouchableOpacity onPress={() => onPress(label)} style={{
            paddingVertical: 10,
            backgroundColor: focused ? colors.secondary : "white",
            borderColor: focused ? colors.primary : colors.grey,
            borderWidth: 1,
            borderRadius: 12,
            justifyContent: "center",
            flex: 1
        }}>
            <Text style={{
                fontFamily: "SoraRegular",
                fontSize: 14,
                color: focused ? colors.primary : "black",
                textAlign: "center",
                textAlignVertical: "center"
            }}>{label}</Text>
        </TouchableOpacity>
    )
}