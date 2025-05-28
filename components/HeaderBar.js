import colors from '@/assets/colors/colors';
import { router } from 'expo-router';
import { CaretLeft, Star } from 'phosphor-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function HeaderBar({ label, RIcon, state, setState }) {


    return (
        <View style={styles.headerBarWrapper}>
            <TouchableOpacity
                onPress={() => router.back()}
                style={styles.headerButton}>
                <CaretLeft size={24} />
            </TouchableOpacity>
            <Text style={styles.headerText}>Details</Text>
            {
                setState &&
                <TouchableOpacity
                    onPress={() => setState(prev => !prev)}
                    style={styles.headerButton}>
                    {RIcon && <RIcon
                        size={24}
                        color={state ? colors.primary : "black"}
                        weight={state ? "fill" : "regular"} />
                    }
                </TouchableOpacity>
                ||
                <View style={styles.headerButton} >
                        {RIcon && <RIcon
                            size={24}
                            color={"black"}
                            weight={"regular"} />
                            || <Star color='transparent' size={24} weight='fill' />}
                </View>
                
            }
        </View>
    );
}

const styles = StyleSheet.create({
    headerBarWrapper: {
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: "center",
        marginTop: 24
    },
    headerButton: {
        padding: 10,
    },
    headerText: {
        fontFamily: "SoraSemiBold",
        fontSize: 16,
    },
})