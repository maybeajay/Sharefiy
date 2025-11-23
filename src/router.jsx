import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen'
import { NavigationContainer } from '@react-navigation/native';
import OnboardingScreen from './components/Onboarding/OnBoarding';
import UserNameScreen from './screens/UserNameScreen';
import AuthLoading from './components/Auth/AuthLoading';
import SendScreen from './screens/SendScreen';
import ReceiveScreen from './screens/ReceiveScreen';
const Stack = createStackNavigator();
const Router = ()=>{
    return(
        <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name='AuthLoading' component={AuthLoading}/>
        <Stack.Screen name='OnBoarding' component={OnboardingScreen}/>
        <Stack.Screen name='UserName' component={UserNameScreen} />
        <Stack.Screen name='Home' component={HomeScreen}/>
        <Stack.Screen name='ShareScreen' component={SendScreen}/>
        <Stack.Screen name='ReceiveScreen' component={ReceiveScreen} />
        </Stack.Navigator>
        </NavigationContainer>
    )

}


export default Router;