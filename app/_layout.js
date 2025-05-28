import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { SharedContextProvider } from '../components/SharedContextProvider';

export default function RootLayout() {

    const [loaded] = useFonts({
        SoraBold: require('../assets/fonts/Sora-Bold.ttf'),
        SoraLight: require('../assets/fonts/Sora-Light.ttf'),
        SoraRegular: require('../assets/fonts/Sora-Regular.ttf'),
        SoraSemiBold: require('../assets/fonts/Sora-SemiBold.ttf'),
    })

    if (!loaded)
        return null

    return (
        <SharedContextProvider>
            <Stack>
                <Stack.Screen name='index' options={{ headerShown: false }} />
                <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
                <Stack.Screen name='details' options={{ headerShown: false }} />
            </Stack>
        </SharedContextProvider>
    )
}