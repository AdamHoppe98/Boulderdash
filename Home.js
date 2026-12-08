import { StyleSheet, View, Pressable, Text } from 'react-native';
import MapView from 'react-native-maps'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { signOut } from 'firebase/auth';
import { auth } from './firebase.js';

export default function Home({ navigation }) {
    const insets = useSafeAreaInsets();

    async function logout(){
        await signOut(auth);
        // replace so the back button doesn't return to the map
        navigation.replace('Login');
    }

    return (
        <View style={styles.container}>
            <MapView style={styles.map} />
            <Pressable
                style={({ pressed }) => [styles.logoutButton, { top: insets.top + 12 }, pressed && styles.buttonPressed]}
                onPress={logout}
            >
                <Text style={styles.logoutText}>Log out</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        // MapView renders nothing unless it is given a size
        ...StyleSheet.absoluteFill,
    },
    logoutButton: {
        position: 'absolute',
        right: 16,
        backgroundColor: '#F97316',
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 10,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
    },
    buttonPressed: {
        opacity: 0.7,
    },
    logoutText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
    },
});
