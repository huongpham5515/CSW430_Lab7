/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import LoginScreen from './src/LoginScreen';
import { PaperProvider } from 'react-native-paper';
import HomeScreen from './src/HomeScreen';
import AddServiceScreen from './src/AddServiceScreen';
import ServiceDetailScreen from './src/ServiceDetailScreen';
import CustomerScreen from './src/CustomerScreen';
import AddCustomerScreen from './src/AddCustomerScreen';
import TransactionScreen from './src/TransactionScreen';
import TransactionDetail from './src/TransactionDetail';
import EditCustomerScreen from './src/EditCustomerScreen';
import CustomerDetailScreen from './src/CustomerDetailScreen';
import AddTransactionScreen from './src/AddTransactionScreen';
import { enableScreens } from 'react-native-screens';
import SettingScreen from './src/SettingScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import EditServiceScreen from './src/EditServiceScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

enableScreens();
const Stack = createNativeStackNavigator();
function App() {
   return (
  <PaperProvider>
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Login' screenOptions={{headerShown: false}}>
        <Stack.Screen name='Login' component={LoginScreen}/>
        <Stack.Screen name='MainApp' component={TabNavigator}/>
      </Stack.Navigator>
    </NavigationContainer>
  </PaperProvider>
  );
}
  // const isDarkMode = useColorScheme() === 'dark';

  // return (
  //   <SafeAreaProvider>
  //     <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
  //     <AppContent />
  //   </SafeAreaProvider>
  // );

  function TransactionStack() {
    return(
      <Stack.Navigator initialRouteName='Transaction' screenOptions={{headerShown: false}}>
        <Stack.Screen name='Transaction' component={TransactionScreen}></Stack.Screen>
        <Stack.Screen name='TransactionDetail' component={TransactionDetail}></Stack.Screen>
        <Stack.Screen name='AddTransaction' component={AddTransactionScreen}></Stack.Screen>
      </Stack.Navigator>
    );
  }

  function CustomerStack(){
    return(
      <Stack.Navigator initialRouteName='Customers' screenOptions={{headerShown: false}}>
      <Stack.Screen name='Customers' component={CustomerScreen}></Stack.Screen>
      <Stack.Screen name='AddCustomer' component={AddCustomerScreen}></Stack.Screen>
      <Stack.Screen name='CustomerDetail' component={CustomerDetailScreen}></Stack.Screen>
      <Stack.Screen name='EditCustomer' component={EditCustomerScreen}></Stack.Screen>
      </Stack.Navigator>
    );
  };


  function SettingStack(){
    return(
      <Stack.Navigator initialRouteName='Settings' screenOptions={{headerShown: false}}>
        <Stack.Screen name='Settings' component={SettingScreen}></Stack.Screen>
      </Stack.Navigator>
    );
  };

  function HomeStack(){
    return(
       <Stack.Navigator initialRouteName='Home'
      screenOptions={{headerShown: false}}>
        <Stack.Screen name='Home' component={HomeScreen}></Stack.Screen>
        <Stack.Screen name='AddService' component={AddServiceScreen}></Stack.Screen>
        <Stack.Screen name='EditService' component={EditServiceScreen}></Stack.Screen>
        <Stack.Screen name='ServiceDetail' component={ServiceDetailScreen}></Stack.Screen>
      </Stack.Navigator>
    );
  }

  const Tab = createBottomTabNavigator();
  const TabNavigator = () => {
      return (
        <Tab.Navigator initialRouteName='Home'
          screenOptions={{
            tabBarShowLabel: true,
            headerShown: false,
            tabBarActiveTintColor:'#949F6E',
            tabBarStyle: {
              backgroundColor: 'white'
            }
          }}
        >
          <Tab.Screen name = 'Home'
           component={HomeStack}
           options={{
            
            tabBarIcon: ({color, size}) => (
              <MaterialDesignIcons name='home' color={color} size={size} />
            ),
           }}/>

          <Tab.Screen name = 'Transaction'
           component={TransactionStack}
           options={{
            tabBarShowLabel: true,
            tabBarIcon: ({color, size}) => (
              <MaterialDesignIcons name='cash' color={color} size={size} />
            ),
           }}/>

           <Tab.Screen name = 'Customers'
           component={CustomerStack}
           options={{
            tabBarShowLabel: true,
            tabBarIcon: ({color, size}) => (
              <MaterialDesignIcons name='account-multiple' color={color} size={size} />
            ),
           }}/>

           <Tab.Screen name = 'Settings'
           component={SettingStack}
           options={{
            tabBarShowLabel: true,
            tabBarIcon: ({color, size}) => (
              <MaterialDesignIcons name='account-settings' color={color} size={size} />
            ),
           }}/>
        </Tab.Navigator>
      );
  }


 

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;