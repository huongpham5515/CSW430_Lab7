import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Text, Button, Appbar} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native';

const COLORS = {
  primary: '#949F6E', 
  background: '#FDFAE0',
  white: '#FFFFFF',
  black: '#000000',
  grey: '#555',
  red: '#FF0000',
};


const SettingScreen = ({navigation}) => {

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem('user_token');

            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{ name: 'Login' }],
                })
            );
        } catch (error) {
            console.log(error);
        }
    };

    return(
        <View style={styles.container}>
            <Appbar.Header style={{backgroundColor: COLORS.primary}}>
                <Appbar.Content title="Settings" titleStyle={{color: COLORS.white, fontWeight: 'bold'}}/>
            </Appbar.Header>

            <View style={styles.content}>
                <Button 
                    mode="contained" 
                    buttonColor={COLORS.primary} 
                    onPress={handleLogout}
                    style={styles.button}
                    labelStyle={{fontSize: 16}}
                >
                    Log Out
                </Button>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    button: {
        borderRadius: 10,
        paddingVertical: 5,
    }
});

export default SettingScreen;