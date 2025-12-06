import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Alert} from 'react-native';
import {Appbar, Text, Menu} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const COLORS = {
  primary: '#949F6E',
  background: '#FDFAE0',
  white: '#FFFFFF',
  black: '#000000',
  red: '#FF0000',
  grey: '#555',
};

const ServiceDetailScreen = ({navigation, route}) => {
  const {serviceId} = route.params;
  const [service, setService] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);

   useEffect(() => {
    fetchData();
  }, [serviceId])

  const fetchData = async () =>{
    try{
    const response = await axios.get(`https://kami-backend-5rs0.onrender.com/services/${serviceId}`)
    setService(response.data);
    }catch(err){
      console.error(err);
    }
  }

  if(!service){
    return null;
  }

  const {_id, name, price, createdAt, updatedAt} = service;

  const formatPrice = price => {
    return `${price.toLocaleString('vi-VN')} ₫`;
  };

  const formatDate = dateString => {
    const options = {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    };
    return new Date(dateString).toLocaleString('vi-VN', options);
  };


  const handleDelete = () => {
    setMenuVisible(false);
    Alert.alert(
      'Warning',
      'Are you sure you want to remove this service? This operation cannot be returned',
      [
        {text: 'CANCEL', style: 'cancel'},
        {text: 'DELETE', style: 'destructive', onPress: () => deleteService()},
      ],
    );
  };

  const deleteService = async () => {
    try {
      const token = await AsyncStorage.getItem('user_token');
      await axios.delete(
        `https://kami-backend-5rs0.onrender.com/services/${service._id}`,
        {
          headers: {Authorization: `Bearer ${token}`},
        },
      );
      Alert.alert('Success', 'Service removed successfully.');
      navigation.navigate('Home');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Could not remove service.');
    }
  };
  

  return (
    <View style={styles.container}>
      <Appbar.Header style={{backgroundColor: COLORS.primary}}>
        <Appbar.BackAction
          onPress={() => navigation.goBack()}
          color={COLORS.white}
        />
        <Appbar.Content
          title="Service detail"
          titleStyle={styles.headerTitle}
        />
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <Appbar.Action
              icon="dots-vertical"
              color={COLORS.white}
              onPress={() => setMenuVisible(true)}
            />
          }>
          <Menu.Item onPress={() => {navigation.navigate('EditService', {service: service})}} title="Edit" />
          <Menu.Item onPress={handleDelete} title="Delete" />
        </Menu>
      </Appbar.Header>

      <View style={styles.content}>
          <View style={styles.row}>
            <Text style={styles.label}>Service name:</Text>
            <Text style={styles.value}>{name}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Price:</Text>
            <Text style={styles.value}>{formatPrice(price)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Creator:</Text>
            <Text style={styles.value}>{service.user.name}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Time:</Text>
            <Text style={styles.value}>{formatDate(createdAt)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Final update:</Text>
            <Text style={styles.value}>{formatDate(updatedAt)}</Text>
          </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
    backgroundColor: COLORS.white,
    margin: 16, 
    borderRadius: 10,
  },
  row: {
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  value: {
    fontSize: 18,
    color: COLORS.grey,
    marginTop: 4,
  },
});

export default ServiceDetailScreen;