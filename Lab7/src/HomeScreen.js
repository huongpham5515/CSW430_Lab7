import React, {useState, useEffect} from 'react';
import {View, StyleSheet, FlatList, Image} from 'react-native';
import {
  Text, List, Button, Appbar, FAB,
} from 'react-native-paper'; 
import axios from 'axios';

const COLORS = {
  primary: '#949F6E', 
  background: '#FDFAE0',
  white: '#FFFFFF',
  black: '#000000',
  grey: '#555',
  red: '#FF0000',
};

const HomeScreen = ({navigation}) => {
  const [services, setServices] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchService();
  }, []);

  const fetchService = async () => {
    console.log('--- Dang goi API ---');
    try {
      const response = await axios.get(
        'https://kami-backend-5rs0.onrender.com/services',
      );
      console.log(' API tra ve data:', JSON.stringify(response.data, null, 2));
      setServices(response.data);
    } catch (err) {
      console.error(' Loi khi fetch: ', err);
        setError('Cannot load data.');
    } 
  };



  const renderItem = ({item}) => {
    const formattedPrice = `${item.price.toLocaleString('vi-VN')} ₫`;
    return (
      <List.Item
        title={item.name}
        titleStyle={styles.itemTitle}
        style={styles.item}
        right={props => (
          <View style={styles.itemRightContainer}>
            <Text style={styles.itemPrice}>{formattedPrice}</Text>
          </View>
        )}
        onPress={() => navigation.navigate('ServiceDetail', {serviceId: item._id})}
      />
    );
  };


  return (
    <View style={styles.container}>
      <Appbar.Header style={{backgroundColor: COLORS.primary}}>
        <Appbar.Content
          title="HUYỀN TRINH"
          titleStyle={styles.headerTitle}
        />
        <Appbar.Action icon="account-circle" onPress={() => {}} />
      </Appbar.Header>

      <View style={styles.content}>
        <Image
          source={require('../asset/logo.png')}
          style={styles.logo}
        />
        <View style={styles.listHeader}>
          <Text style={styles.title}>Danh sach dich vu</Text>
          <FAB
            style={[styles.fab, {backgroundColor: COLORS.primary}]}
            icon="plus"
            onPress={() => navigation.navigate('AddService')}
            color={COLORS.background}
            size="small"
          />
        </View>

        <FlatList
          data={services}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          style={styles.list}
        />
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
    fontWeight: 'bold',
    fontSize: 20,
    color: COLORS.white,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  logo: {
    width: 90,
    height: 70,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  fab: {
    borderRadius: 50,
  },
  list: {
    flex: 1,
  },
  item: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 5,
  },
  itemTitle: {
    fontWeight: 'bold',
    color: COLORS.black,
  },
  itemRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 16,
    color: COLORS.grey,
    marginRight: 8,
  },
  
});

export default HomeScreen;