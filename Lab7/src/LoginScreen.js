import axios from 'axios';
import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import { TextInput, Text, Button} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
const LoginScreen = ({navigation}) => {
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [error, setError] = useState('')
    const login = async () => {
        try{
            const response = await axios.post('https://kami-backend-5rs0.onrender.com/auth',
                {
                    phone: phone,
                    password: password
                }
            );

            const token = response.data.token
            if(token){
                await AsyncStorage.setItem('user_token', token);
                navigation.replace('MainApp');
            }else{
                setError('Khong nhan duoc token tu server')
            }
        }catch(err){
            console.log(err);
        }
    }
    return (
        <View style={styles.container}>
            <View style={styles.infor}>
            <Text variant='displayMedium' style={styles.text}>Login</Text>
            <View>
                <TextInput label="Phone" value={phone} mode="outlined" 
                onChangeText={phone => setPhone(phone)} style={styles.textInput}
                outlineColor='#949F6E'
                theme={{roundness: 10}}/>

                <TextInput label="Password" value={password} mode='outlined' 
                onChangeText={password => setPassword(password)} secureTextEntry ={!isPasswordVisible}
                style={styles.textInput}
                 outlineColor='#949F6E'
                theme={{roundness: 10}}
                right={
                    <TextInput.Icon
                    icon={isPasswordVisible ? "eye" : "eye-off"}
                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}/>
                }/>
            </View>
            <Button mode='contained' style={styles.button} buttonColor='#949F6E'
            labelStyle={{fontSize: 18}} onPress={() => login()}>
                Login
            </Button>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        justifyContent: 'center',
        backgroundColor: '#FDFAE0'
        
    },
    infor: {
        marginHorizontal: 20,

    },
    text: {
        alignSelf: 'center',
        color: '#949F6E',
        marginBottom: 40,
        fontWeight: 'bold',
    }, 
    textInput: {
        marginTop: 10,
        borderRadius: 10,
        paddingVertical: 3
    },
    button: {
        marginTop: 25,
        paddingVertical: 5,
        borderRadius: 10,
    }

});
export default LoginScreen;