import { Text, View, Image, StyleSheet} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function ChestDetailScreen() {
  return (
    <SafeAreaView style = {styles.container}>
      <View style = {styles.card}>
        <Text style = {styles.title}>RUTINA DE PECHO</Text>
        <Image source={ require('../assets/pecho.png')}
         style = {styles.img}
        />
        <Text style = {styles.text}>La mejor rutina de pecho del mundo, para estar mamadisimo en 2 semanas.</Text>
      </View>
      </SafeAreaView>
    );
    
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F8F6F1',
    },
    title: {
        
        fontSize: 20,
        alignSelf: 'center',
        color: '#2B2F2A',
        fontWeight: 'bold',
        marginBlockEnd: 16,
    },
    text: {
        
        alignSelf: 'flex-start',
        color: '#2B2F2A',
        marginBlockStart: 12,
    },
    img: {
        width: 400,
        height: 400,
        alignSelf: 'center',
        resizeMode: 'contain',
    },
    card: {
        alignItems: 'center',
        backgroundColor: '#FF7B00',
        borderRadius: 12,
        margin: 16,
        padding: 20,
        elevation: 5,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84
    },
});