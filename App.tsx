import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChestDetailScreen from './src/screens/ChestDetailScreen'
import DrawerNavigator from './src/navigators/DrawerNavigator';
export type RootStackParamList = {
  MainDrawer: undefined;
  ChestDetail: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer >
      <Stack.Navigator initialRouteName='MainDrawer'>
        <Stack.Screen
        name="MainDrawer"
        component={DrawerNavigator}
        options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ChestDetail"
          component={ChestDetailScreen}
          options={{
            headerShown: true,
            title: 'DETALLE DE RUTINA',
            headerStyle: {
              backgroundColor: '#1D3557',
            },
            headerTintColor: '#F2F2F2',
          }}
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}


