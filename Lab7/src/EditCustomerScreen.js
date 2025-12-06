import React, {useState} from 'react';
import {StyleSheet, View, Alert} from 'react-native';
import { TextInput,  Text, Appbar, Button} from 'react-native-paper';
import axios from 'axios';
import AsyncStorage  from '@react-native-async-storage/async-storage';


const COLORS = {
    primary: '#949F6E',
    background: '#FDFAE0',
    white: '#FFFFFF',
    red: '#FF0000',
}
const EditCustomerScreen = ({navigation, route}) => {
    const {customer} = route.params;
    const [name, setName] = useState(customer.name);
    const[phone, setPhone] = useState(customer.phone);
    const [error, setError] = useState('');
   

    const handleEditService = async() => {
        if(!name || !phone){
            setError('You need to fill all the blank');
            return;
        }
        setError('');
        try{
            const token = await AsyncStorage.getItem('user_token');
            if(!token){
                setError('You need to login to perform this function');
                return;
            }
            const response = await axios.put(`https://kami-backend-5rs0.onrender.com/customers/${customer._id}`,
                {
                    name: name,
                    phone: phone
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}` 
                    }
                }
            );
           Alert.alert(
                'Successful',
                'You have updated the customer!',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.navigate('Customers') 
                    }
                ]
            );
        }catch(err){
            setError(err.message);
        }

    }

    return (
        <View style={styles.container}>
            <Appbar.Header style={{backgroundColor: COLORS.primary}}>
                <Appbar.BackAction onPress={() => navigation.goBack()} color={COLORS.white}/>
                <Appbar.Content title='Edit Customer' titleStyle={styles.header}/>
            </Appbar.Header>
            <View style={styles.formContainer}>
                <Text style={styles.text}>Customer Name *</Text>
                <TextInput
                    label="Name"
                    value={name}
                    mode="outlined"
                    onChangeText={setName}
                    style={styles.textInput}
                    outlineColor={COLORS.primary}
                    theme={{roundness: 10}}
                    />
                <Text style={styles.text}>Phone *</Text>
                <TextInput
                    label="Phone"
                    value={phone}
                    mode="outlined"
                    onChangeText={setPhone}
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
                onPress={handleEditService}
                >
                Edit Customer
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
  header: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  formContainer: {
    padding: 20,
  },
  textInput: {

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
  text:{
    marginTop: 15,
    paddingLeft: 8,
    fontSize: 15,
    fontWeight: 'bold'
  }
});

export default EditCustomerScreen;