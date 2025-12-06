import React, {useEffect, useState} from 'react';
import {StyleSheet, View, ScrollView, Alert} from 'react-native';
import {Text, Appbar, Card, Divider, Menu} from 'react-native-paper';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COLORS = {
    primary: '#949F6E',
    background: '#FDFAE0',
    white: '#FFFFFF',
    red: '#FF0000',
    grey: '#555',
    black: '#000000',
}

const TransactionDetail = ({navigation, route}) => {
    const {transId} = route.params;
    const [transac, setTransaction] = useState(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        fetchDetail();
    }, [transId]);

    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    const formatDate = dateString => {
        const options ={
             year: 'numeric', month: 'numeric', day: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit',
        };
        return new Date(dateString).toLocaleString('vi-VN', options);
    }

    const fetchDetail = async () => {
        try{
            const response = await axios.get(`https://kami-backend-5rs0.onrender.com/transactions/${transId}`);
            setTransaction(response.data)
        }catch(err){
            console.log(err);
        }
    };
    const handleCancelTransaction = () => {
        closeMenu();
        setTimeout(() => {
            Alert.alert(
                'Warning',
                'Are you sure you want to cancel this transaction? This will affect the customer transaction information',
                [
                    { text: 'CANCEL', style: 'cancel' },
                    { text: 'YES', onPress: () => deleteTransaction(), style: 'destructive' },
                ]
            );
        }, 200);
    };

    const deleteTransaction = async () => {
        try {
            const token = await AsyncStorage.getItem('user_token');
            await axios.delete(
                `https://kami-backend-5rs0.onrender.com/transactions/${transId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            Alert.alert("Success", "Transaction cancelled successfully", [
                { text: "OK", onPress: () => navigation.navigate('Transaction') }
            ]);
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Could not cancel transaction");
        }
    };

    if(!transac) return null;

    const finalPrice = transac.price
    const originalPrice = transac.priceBeforePromotion;
    const discountAmount = originalPrice - finalPrice;

    return (
        <View style={styles.container}>
            <Appbar.Header style={{backgroundColor: COLORS.primary}}>
                <Appbar.BackAction onPress={() => navigation.goBack()} color={COLORS.white} />
                <Appbar.Content title="Transaction Detail" titleStyle={{color: COLORS.white, fontWeight: 'bold'}} />
                
                <Menu
                    visible={visible}
                    onDismiss={closeMenu}
                    anchor={
                        <Appbar.Action icon="dots-vertical" color={COLORS.white} onPress={openMenu} />
                    }>
                    <Menu.Item
                        title="See more details" 
                    />
                    <Menu.Item 
                        onPress={handleCancelTransaction} 
                        title="Cancel transaction" 
                        titleStyle={{color: COLORS.red}}
                    />
                </Menu>
            </Appbar.Header>
            
            <ScrollView> 
            <Card style={styles.card}>
                <Card.Title title="General Information" titleStyle={styles.cardTitle} />
                <Card.Content>
                    <View style={styles.row}>
                        <Text style={styles.label}>Transaction code</Text>
                        <Text style={styles.value}>{transac.id}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Customer</Text>
                        <Text style={styles.value}>{transac.customer?.name} - {transac.customer?.phone}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Creation time</Text>
                        <Text style={styles.value}>{formatDate(transac.createdAt)}</Text>
                    </View>
                </Card.Content>
            </Card>
            <Card style={styles.card}>
                <Card.Title title="Service List" titleStyle={styles.cardTitle}/>
                    <Card.Content>
                    {transac.services && transac.services.map((service, index) => (
                        <View key={index} style={styles.serviceRow}>
                            <Text style={styles.serviceName}>{service.name}</Text>
                            <Text>x{service.quantity}</Text>
                            <Text style={styles.servicePrice}>{service.price ? service.price.toLocaleString('vi-VN') : 0} ₫</Text>
                        </View>
                    ))}
                    <Divider style={{marginVertical: 10}}/>
                    <View style={styles.row}>
                            <Text style={styles.label}>Total</Text>
                            <Text style={styles.value}>{originalPrice.toLocaleString('vi-VN')} ₫</Text>
                    </View>
                </Card.Content>
            </Card>
            <Card style={styles.card}>
                <Card.Title title="Cost" titleStyle={styles.cardTitle} />
                <Card.Content>
                    <View style={styles.row}>
                        <Text style={styles.label}>Amount of money</Text>
                        <Text style={styles.value}>{originalPrice.toLocaleString('vi-VN')} ₫</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Discount</Text>
                        <Text style={styles.value}>- {discountAmount.toLocaleString('vi-VN')} ₫</Text>
                    </View>
                    <Divider style={{marginVertical: 10}} />
                    <View style={styles.row}>
                        <Text style={[styles.label, {fontWeight: 'bold', fontSize: 18}]}>Total payment</Text>
                        <Text style={[styles.value, {color: COLORS.primary, fontSize: 18}]}>{finalPrice.toLocaleString('vi-VN')} ₫</Text>
                    </View>
                </Card.Content>
            </Card>   
            </ScrollView>     
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
         backgroundColor: COLORS.background,
    },
      card: {
        backgroundColor: COLORS.white,
        borderRadius: 8,
        elevation: 3,
        marginHorizontal: 15,
        marginTop: 15,
        marginBottom: 5,
    },
    cardTitle: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    serviceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
        alignItems: 'center',
    },
    label: {
        color: COLORS.grey,
        fontSize: 14,
    },
    value: {
        color: COLORS.black,
        fontWeight: 'bold',
    },
    serviceName: {
        flex: 1,
        fontWeight: 'bold',
        color: COLORS.black,
        marginRight: 10,
    },
    servicePrice: {
        fontWeight: 'bold',
        color: COLORS.black,
        marginLeft: 10,
    }
});

export default TransactionDetail;