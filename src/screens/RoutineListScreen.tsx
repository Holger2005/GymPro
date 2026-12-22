import { TouchableOpacity, Text, View, StyleSheet,Alert} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RoutineListScree({ navigation }: any) {
    return (
        <SafeAreaView style = {styles.container}>
            <View>
                <Text style = {styles.title}>Rutina de entrenamiento</Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('ChestDetail')}
                >
                    <Text style={styles.buttonText}>Ver rutina de pecho</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => Alert.alert('Has entrado a la rutina de entrenamiento')}
                >
                    <Text style={styles.buttonText}>Exito</Text>
                </TouchableOpacity>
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
    },title: {
        
        fontSize: 20,
        alignSelf: 'center',
        color: '#2B2F2A',
        fontWeight: 'bold',
        marginBlockEnd: 16,
    },
    button: {
        marginBlockStart: 16,
        backgroundColor: '#FF7B00',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
    }
});