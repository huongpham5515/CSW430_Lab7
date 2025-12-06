import React, {useState, useEffect} from 'react';
import {StyleSheet, View, ScrollView, Alert, TouchableOpacity} from 'react-native';
import {Text, Appbar, Button} from 'react-native-paper';
import {Dropdown} from 'react-native-element-dropdown';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COLORS = {
    primary: '#949F6E',
    background: '#FDFAE0',
    white: '#FFFFFF',
    red: '#FF0000',
    grey: '#555',
    inputBg: '#F2F2F2'
};

const AddTransactionScreen = ({navigation}) => {
    const [customers, setCustomers] = useState([]);
    const [services, setServices] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const [selectedServices, setSelectedServices] = useState({}); 
    
    const executors = [
        { label: 'Huyen Trinh'},
    ];

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [custRes, servRes] = await Promise.all([
                axios.get('https://kami-backend-5rs0.onrender.com/customers'),
                axios.get('https://kami-backend-5rs0.onrender.com/services')
            ]);
            setCustomers(custRes.data);
            setServices(servRes.data);
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Could not load data");
        }
    };

    const handleToggleService = (service) => {
        setSelectedServices(prev => {
            const newState = {...prev};
            if (newState[service._id]) {
                delete newState[service._id];
            } else {
                newState[service._id] = {
                    quantity: 1,
                    userId: executors[0].value, 
                    price: service.price 
                };
            }
            return newState;
        });
    };

    const handleChangeQuantity = (serviceId, delta) => {
        setSelectedServices(prev => {
            const newState = {...prev};
            if (newState[serviceId]) {
                const newQty = Math.max(1, newState[serviceId].quantity + delta);
                newState[serviceId] = {...newState[serviceId], quantity: newQty};
            }
            return newState;
        });
    };

    const handleChangeExecutor = (serviceId, userId) => {
        setSelectedServices(prev => {
            const newState = {...prev};
            if (newState[serviceId]) {
                newState[serviceId] = {...newState[serviceId], userId: userId};
            }
            return newState;
        });
    };

    const totalAmount = Object.values(selectedServices).reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    const handleSubmit = async () => {
        if (!selectedCustomer) {
            Alert.alert("Missing Info", "Please select a customer");
            return;
        }
        if (Object.keys(selectedServices).length === 0) {
            Alert.alert("Missing Info", "Please select at least one service");
            return;
        }

        try {
            const token = await AsyncStorage.getItem('user_token');
            const payload = {
                customerId: selectedCustomer,
                services: Object.keys(selectedServices).map(svcId => ({
                    _id: svcId,
                    quantity: selectedServices[svcId].quantity,
                }))
            };

            await axios.post(
                'https://kami-backend-5rs0.onrender.com/transactions',
                payload,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            Alert.alert("Success", "Transaction added!", [
                { text: "OK", onPress: () => navigation.navigate('Transaction') }
            ]);

        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Transaction failed");
        }
    };

    return (
        <View style={styles.container}>
            <Appbar.Header style={{backgroundColor: COLORS.primary}}>
                <Appbar.BackAction onPress={() => navigation.goBack()} color={COLORS.white} />
                <Appbar.Content title="Add transaction" titleStyle={styles.headerTitle} />
            </Appbar.Header>

            <ScrollView style={styles.content}>
                <Text style={styles.sectionLabel}>Customer *</Text>

                <Dropdown
                    style={styles.dropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    data={customers}
                    maxHeight={300}
                    labelField="name"
                    valueField="_id"
                    placeholder="Select customer"
                    value={selectedCustomer}
                    onChange={item => setSelectedCustomer(item._id)}
                />

                <View style={styles.serviceListContainer}>
                    {services.map((service) => {
                        const isSelected = !!selectedServices[service._id];
                        const currentData = selectedServices[service._id];

                        return (
                            <View key={service._id} style={styles.serviceItem}>
                                <View style={styles.checkboxRow}>
                                    <BouncyCheckbox
                                        size={25}
                                        fillColor={COLORS.primary}
                                        unfillColor="#FFFFFF"
                                        text={service.name}
                                        iconStyle={{ borderColor: COLORS.primary }}
                                        innerIconStyle={{ borderWidth: 2 }}
                                        textStyle={{ textDecorationLine: "none", color: COLORS.grey }}
                                        onPress={() => handleToggleService(service)}
                                        isChecked={isSelected}
                                    />
                                </View>

                                {isSelected && (
                                    <View style={styles.serviceDetail}>
                                        <View style={styles.controlsRow}>
                                            <View style={styles.qtyContainer}>
                                                <TouchableOpacity onPress={() => handleChangeQuantity(service._id, -1)} style={styles.qtyBtn}>
                                                    <Text style={styles.qtyBtnText}>-</Text>
                                                </TouchableOpacity>
                                                <Text style={styles.qtyValue}>{currentData.quantity}</Text>
                                                <TouchableOpacity onPress={() => handleChangeQuantity(service._id, 1)} style={styles.qtyBtn}>
                                                    <Text style={styles.qtyBtnText}>+</Text>
                                                </TouchableOpacity>
                                            </View>

                                            <Dropdown
                                                style={styles.executorDropdown}
                                                placeholderStyle={styles.placeholderStyle}
                                                selectedTextStyle={styles.selectedTextStyle}
                                                data={executors}
                                                labelField="label"
                                                valueField="value"
                                                placeholder="Executor"
                                                value={currentData.userId}
                                                onChange={item => handleChangeExecutor(service._id, item.value)}
                                            />
                                        </View>
                                        <Text style={styles.priceText}>
                                            Price: {(service.price * currentData.quantity).toLocaleString('vi-VN')} ₫
                                        </Text>
                                    </View>
                                )}
                            </View>
                        );
                    })}
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <Button 
                    mode="contained" 
                    buttonColor={COLORS.primary} 
                    style={styles.summaryButton}
                    onPress={handleSubmit}
                >
                    See summary: ({totalAmount.toLocaleString('vi-VN')} ₫)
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
    headerTitle: {
        color: COLORS.white,
        fontWeight: 'bold',
    },
    content: {
        padding: 16,
        paddingBottom: 100, 
    },
    sectionLabel: {
        fontWeight: 'bold',
        marginBottom: 8,
        color: COLORS.black,
    },
    dropdown: {
        height: 50,
        borderColor: 'gray',
        borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: COLORS.white,
        marginBottom: 20,
    },
    placeholderStyle: {
        fontSize: 16,
        color: 'gray',
    },
    selectedTextStyle: {
        fontSize: 16,
        color: COLORS.black,
    },
    serviceListContainer: {
        marginTop: 10,
    },
    serviceItem: {
        marginBottom: 15,
        backgroundColor: 'transparent',
    },
    checkboxRow: {
        marginBottom: 5,
    },
    serviceDetail: {
        marginLeft: 35,
        marginTop: 5,
    },
    controlsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    qtyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        backgroundColor: COLORS.white,
    },
    qtyBtn: {
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    qtyBtnText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.grey,
    },
    qtyValue: {
        paddingHorizontal: 10,
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    executorDropdown: {
        width: 150,
        height: 40,
        borderColor: 'gray',
        borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: COLORS.white,
        marginLeft: 10,
    },
    priceText: {
        color: COLORS.red,
        fontWeight: 'bold',
        marginTop: 5,
    },
    footer: {
        padding: 16,
        backgroundColor: COLORS.background,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    summaryButton: {
        borderRadius: 8,
        paddingVertical: 5,
    }
});

export default AddTransactionScreen;