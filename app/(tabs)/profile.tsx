import { Colors } from '@/constants/Colors';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.text}>Profile Screen</Text>
            {/* Bottom spacer for floating tab bar */}
            <View style={{ height: 100 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        padding: 24,
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100%',
    },
    text: {
        color: Colors.text,
        fontSize: 20,
        fontWeight: 'bold',
    },
});
