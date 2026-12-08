import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MainScreen from './src/screens/MainScreen';
import AboutScreen from './src/screens/AboutScreen';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Drawer.Navigator
        initialRouteName="Main"
        screenOptions={{
          headerStyle: { backgroundColor: '#1F4E79' },
          headerTintColor: '#fff',
          drawerActiveTintColor: '#1F4E79',
        }}
      >
        <Drawer.Screen name="Main" component={MainScreen} options={{ title: 'Pay Calculator' }} />
        <Drawer.Screen name="About" component={AboutScreen} options={{ title: 'About' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
