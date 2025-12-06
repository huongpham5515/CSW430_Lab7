import React, {useState} from 'react';
import {View, StyleSheet, Alert} from 'react-native';
import {Text, TextInput, Appbar, Button} from 'react-native-paper';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COLORS = {
    primary: '#949F6E',
    background: '#FDFAE0',
    white: '#FFFFFF',
    red: '#FF0000',
}

const EditServiceScreen = ({navigation, route}) => {
    const {service} = route.params;
    const [name, setName] = useState(service.name);
    const [price, setPrice] = useState(service.price.toString());
    const [error, setError] = useState('');

    const handleUpdateService = async () =>{
        if(!name || !price){
            setError('Please enter the name and price');
            return;
        }
        setError('');
        try{
            const token = await AsyncStorage.getItem('user_token');
            if(!token){
                setError('You need to login to edit services');
                return;
            }

            const response = await axios.put(`https://kami-backend-5rs0.onrender.com/services/${service._id}`,
                 {
                    name: name,
                    price: price,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            Alert.alert("Successful", "You have edit a service!");
            navigation.navigate('Home');
        }catch(err){
            console.error(err);
            setError('Cannot edit service');
        }
    };

    return (
    <View style={styles.container}>
      
      <Appbar.Header style={{backgroundColor: COLORS.primary}}>
        <Appbar.BackAction
          onPress={() => navigation.goBack()}
          color={COLORS.white}
        />
        <Appbar.Content title="Service" titleStyle={styles.headerTitle} />
      </Appbar.Header>
      <View style={styles.formContainer}>
        <TextInput
          label="Name"
          value={name}
          mode="outlined"
          onChangeText={setName}
          style={styles.textInput}
          outlineColor={COLORS.primary}
          theme={{roundness: 10}}
        />

        <TextInput
          label="Price"
          value={price}
          mode="outlined"
          onChangeText={setPrice}
          style={styles.textInput}
          outlineColor={COLORS.primary}
          theme={{roundness: 10}}
          keyboardType="numeric"
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Button
          mode="contained"
          style={styles.button}
          buttonColor={COLORS.primary}
          labelStyle={{fontSize: 18}}
          onPress={handleUpdateService}
        >
          Update
        </Button>
      </View>
      </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  formContainer: {
    padding: 20,
  },
  textInput: {
    marginTop: 10,
    borderRadius: 10,
    paddingVertical: 3,
  },
  button: {
    marginTop: 25,
    paddingVertical: 5,
    borderRadius: 10,
  },
  errorText: {
    color: COLORS.red,
    marginTop: 10,
    textAlign: 'center',
  },
});

export default EditServiceScreen;