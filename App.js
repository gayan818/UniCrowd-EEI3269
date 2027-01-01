import { NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import  LoginScreen  from "./screens/LoginScreen";
import  SignupScreen  from "./screens/SignupScreen";
import  HomeScreen  from "./screens/HomeScreen";

const RootStack = createNativeStackNavigator();

export default function App(){
    return(
        <NavigationContainer>
            <RootStack.Navigator initialRouteName ="Login">
                <RootStack.Screen name="Login" component={LoginScreen} />
                <RootStack.Screen name="SignUp" component={SignupScreen} />
                <RootStack.Screen name="Home" component={HomeScreen } />
            </RootStack.Navigator>
        </NavigationContainer>
    );
}
