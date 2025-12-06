import React, {useEffect, useState} from 'react';
import {StyleSheet, View, ScrollView, Alert} from 'react-native';
import {Text, Appbar, Card, Menu, Divider} from 'react-native-paper';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COLORS = {
    primary: '#949F6E',
    background: '#FDFAE0',
    white: '#FFFFFF',
    red: '#FF0000',
    grey: '#555',
    black: '#000000',
};

const CustomerDetailScreen = ({route, navigation}) => {
    const [customer, setCustomer] = useState(null);
    const [menuVisible, setMenuVisible] = useState(false);
    const {id} = route.params; 

    useEffect(() => {
        fetchCustomerDetail();
    }, [id]);

    const fetchCustomerDetail = async () => {
        try{
            const response = await axios.get(`https://kami-backend-5rs0.onrender.com/Customers/${id}`);
            setCustomer(response.data);
        }catch(err){
            console.log(err);
            Alert.alert("Error", "Could not load customer details.");
        }
    };

    const handleDelete = () => {
        setMenuVisible(false);
       setTimeout(() => {
            Alert.alert(
                'Warning',
                'Are you sure you want to remove this client? This will not be possible to return',
                [
                    {text: 'CANCEL', style: 'cancel'},
                    {text: 'DELETE', style: 'destructive', onPress: () => deleteCustomer()},
                ],
            );
        }, 500);
    };

    const deleteCustomer = async () => {
        try {
            const token = await AsyncStorage.getItem('user_token');
            await axios.delete(
                `https://kami-backend-5rs0.onrender.com/Customers/${id}`,
                {
                    headers: {Authorization: `Bearer ${token}`},
                },
            );
            Alert.alert('Success', 'Customer removed successfully.');
            navigation.goBack();
        } catch (err) {
            console.error(err);
            Alert.alert('Error', 'Could not remove customer.');
        }
    };

    if(!customer){
        return null; 
    }

    const formatDate = dateString => {
        if (!dateString) return '';
        const options ={
            day: '2-digit', month: '2-digit', year: '2-digit',
            hour: '2-digit', minute: '2-digit'
        };
        return new Date(dateString).toLocaleString('vi-VN', options);
    }

    const formatPrice = price => {
        return price ? `${price.toLocaleString('vi-VN')} ₫` : '0 ₫';
    };

    return(
        <View style={styles.container}>
            <Appbar.Header style={{backgroundColor: COLORS.primary}}>
                <Appbar.BackAction onPress={() => navigation.goBack()} color={COLORS.white}/>
                <Appbar.Content title="Customer detail" titleStyle={styles.headerTitle} />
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
                    <Menu.Item onPress={() => {
                        setMenuVisible(false);
                        navigation.navigate('EditCustomer', {customer: customer}); 
                    }} title="Edit" />
                    <Menu.Item onPress={handleDelete} title="Delete" titleStyle={{color: COLORS.red}} />
                </Menu>
            </Appbar.Header>

            <ScrollView style={styles.scrollContainer}>
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>General information</Text>
                    
                    <View style={styles.row}>
                        <Text style={styles.label}>Name:</Text>
                        <Text style={styles.value}>{customer.name}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Phone:</Text>
                        <Text style={styles.value}>{customer.phone}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Total spent:</Text>
                        <Text style={styles.valuePrimary}>{formatPrice(customer.totalSpent)}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Time:</Text>
                        <Text style={styles.value}>{formatDate(customer.createdAt)}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Last update:</Text>
                        <Text style={styles.value}>{formatDate(customer.updatedAt)}</Text>
                    </View>
                </View>

                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Transaction history</Text>
                    
                    {customer.transactions && customer.transactions.map((trans, index) => (
                        <Card key={index} style={styles.transactionCard}>
                            <Card.Content>
                                <Text style={styles.transCode}>{trans.id} - {formatDate(trans.createdAt)}</Text>
                                {trans.services && trans.services.map((service, sIndex) => (
                                    <Text key={sIndex} style={styles.serviceItem}>- {service.name}</Text>
                                ))}
                                <Text style={styles.transPrice}>{formatPrice(trans.price)}</Text>
                            </Card.Content>
                        </Card>
                    ))}
                </View>
            </ScrollView>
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
        fontSize: 20,
    },
    scrollContainer: {
        flex: 1,
        padding: 10,
    },
    sectionContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        elevation: 3, // Tạo bóng đổ nhẹ giống Card
    },
    sectionTitle: {
        color: COLORS.primary,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 5,
    },
    label: {
        fontWeight: 'bold',
        color: COLORS.black,
        width: 100, 
    },
    value: {
        color: COLORS.grey,
        flex: 1,
    },
    valuePrimary: {
        color: COLORS.primary,
        fontWeight: 'bold',
        flex: 1,
    },

    transactionCard: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 10,
        elevation: 1,
    },
    transCode: {
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: 5,
    },
    serviceItem: {
        color: COLORS.grey,
        marginLeft: 10,
    },
    transPrice: {
        color: COLORS.primary,
        fontWeight: 'bold',
        textAlign: 'right',
        marginTop: 5,
    }
});

export default CustomerDetailScreen;