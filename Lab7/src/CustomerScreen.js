import React, {useEffect, useState} from 'react';
import {View, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {Text, Button, Appbar, FAB} from 'react-native-paper';
import axios from 'axios';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

const COLORS = {
  primary: '#949F6E', 
  background: '#FDFAE0',
  white: '#FFFFFF',
  black: '#000000',
  grey: '#555',
  red: '#FF0000',
};
const CustomerScreen = ({navigation}) => {
    const [customers, setCustomers] = useState([]);

    useEffect(() =>{
        fetchCustomer();
    }, []);
    const fetchCustomer = async() => {
        try{
            const response = await axios.get('https://kami-backend-5rs0.onrender.com/customers');
            setCustomers(response.data);
        }catch(err){
            console.log(err);
        }
    };

    const renderItem = ({item}) => {
         const totalSpent = item.totalSpent ? item.totalSpent.toLocaleString('vi-VN') : '0';
        return(
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('CustomerDetail', {id: item._id})}>
                <View style={styles.infoContainer}>
                   <Text style={styles.label}>
                        Customer: <Text style={styles.value}>{item.name}</Text>
                    </Text>
                    <Text style={styles.label}>
                        Phone: <Text style={styles.valueNormal}>{item.phone}</Text>
                    </Text>
                    <Text style={styles.label}>
                        Total money: <Text style={styles.money}>{item.totalSpent} ₫</Text>
                    </Text>
                </View>
                <View style={styles.iconCard}>
                    <MaterialDesignIcons
                    name='crown' size={30} color={COLORS.primary}/>
                    <Text style={styles.loyal}>{item.loyalty}</Text>
                </View>
            </TouchableOpacity>
        );
    };
    return(
        <View style={styles.container}>
           <Appbar.Header style={{backgroundColor: COLORS.primary}}>
            <Appbar.Content title="Customers" titleStyle={styles.header}/>
           </Appbar.Header>

           <FlatList data={customers} keyExtractor={item => item._id} renderItem={renderItem}/>

            <FAB
            style={styles.fab}
            icon="plus"
            color={COLORS.white}
            onPress={() => navigation.navigate('AddCustomer')}/>
        </View>
    );

}

export default CustomerScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        fontWeight: 'bold',
        color: 'white'
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 8,
        elevation: 5,
        flexDirection: 'row' ,
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#eee',
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginHorizontal: 20,
        marginTop: 10,
        marginBottom: 10
    },
    infoContainer: {
        flex: 1
    },
    iconCard: {
        justifyContent: 'center',
    },
    loyal: {
        paddingRight: 20,
        fontSize: 12,
        fontWeight: 'bold',
    },
     label: {
        fontSize: 14,
        color: COLORS.grey,
        marginBottom: 4,
        fontWeight: 'bold'
    },
      money: {
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    fab: {
        borderRadius: 50,
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        backgroundColor: COLORS.primary
    }
});