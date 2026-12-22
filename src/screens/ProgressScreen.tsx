import { Text, View,StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProgressScreen() {
    return (
        <SafeAreaView style = {styles.container}>
            <View>
                <Text style= {styles.title}>Progreso</Text>
                <Text style= {styles.text}>Rutinas realizadas: 2</Text>
                <Text style= {styles.text}>Calorías quemadas: 1000 Calorías</Text>
            </View>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F8F6F1',
    },
    text: {
        fontSize: 16,
        alignSelf: 'flex-start',
        color: '#2B2F2A',
    },
    title: {
        
        fontSize: 20,
        alignSelf: 'center',
        color: '#2B2F2A',
        fontWeight: 'bold',
        marginBlockEnd: 16,
    }
});