import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import ProgressScreen from "../screens/ProgressScreen";
import RoutineListScreen from "../screens/RoutineListScreen";
const Tab = createBottomTabNavigator();

export default function TagNavigator(){

  return(
    <Tab.Navigator screenOptions={({route})=>({

      headerShown: false,
      tabBarIcon: ({focused, color, size})=>{

        let iconName: any = 'List';

        if(route.name === 'Progreso') {
          iconName = focused ? 'analytics' : 'analytics';
        }else if(route.name === 'Rutina') {
          iconName = focused ? 'barbell': 'barbell';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarStyle: { backgroundColor: '#1D3557'},
      tabBarActiveTintColor: '#FF7B00',
      tabBarInactiveTintColor: 'gray',
      
    })}>
      <Tab.Screen
        name='Progreso'
        component={ProgressScreen}
        options={{title: 'Progreso'}}
      />
      <Tab.Screen
        name='Rutina'
        component={RoutineListScreen}
        options={{title: 'Rutina'}}
      />
    </Tab.Navigator>

  )
}


