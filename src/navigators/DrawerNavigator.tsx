import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import SettingsScreen from "../screens/SettingsScreen";
import TagNavigator from "./TabNavigator";
const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
    return (
        <Drawer.Navigator
        screenOptions={{
        headerStyle: {
          backgroundColor: '#1D3557',
        },
        headerTintColor: '#F2F2F2',
        drawerStyle: {
          backgroundColor: '#1D3557',
        },
        drawerActiveTintColor: '#FF7B00',
        drawerInactiveTintColor: '#F2F2F2',
      }}
            initialRouteName="Panel">
            
            <Drawer.Screen
            name='Panel'
            component={TagNavigator}
            options={{title: 'MI ENTRENAMIENTO GYMPRO - HOLGER ORDOÑEZ', drawerIcon: ({ color, size }) => (
            <Ionicons name="barbell" size={size} color={color} />)}}
            />
            <Drawer.Screen
            name='Detail'
            component={SettingsScreen}
            options={{title: 'CONFIGURACIÓN', drawerIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />)}}
            />

        </Drawer.Navigator>
    );

    
}
