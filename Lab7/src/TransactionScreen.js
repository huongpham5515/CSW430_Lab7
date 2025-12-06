import React, {useEffect, useState} from 'react';
import {TouchableOpacity, StyleSheet, View, FlatList} from 'react-native';
import {Text, Appbar, FAB} from 'react-native-paper';
import axios from 'axios';


const COLORS = {
    primary: '#949F6E',
    background: '#FDFAE0',
    white: '#FFFFFF',
    red: '#FF0000',
}
const TransactionScreen = ({navigation}) =>{
    const [transacs, setTransactions] = useState([]);

    useEffect(() => {
        fetchTransaction();
    }, []);

    const fetchTransaction = async() => {
        try{
        const response = await axios.get('https://kami-backend-5rs0.onrender.com/transactions');
        setTransactions(response.data);
        console.log(response.data);
        }catch(err){
            console.log(err);
        }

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

    const renderItem = ({item}) => {
        const price = item.price ? item.price.toLocaleString('vi-VN') : '0';
        return(
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('TransactionDetail', {transId: item._id})}>
            <View style={styles.infoContainer}>
                <View style={styles.information}>
                <Text style={styles.text}>{item.id} - {formatDate(item.createdAt)} 
                    {item.status === 'cancelled' && (
                    <Text style={styles.status}>- Cancelled</Text>
                )}
                </Text>
                {item.services && item.services.map((service, index) => (
                    <Text style={styles.serviceName} numberOfLines={1} ellipsizeMode="tail" key={index}>- {service.name}</Text>
                ))}
                <Text style={{color: '#7c7c7cff'}}>Customer: {item.customer?.name}</Text>
                </View>
               
                <View style={styles.priceContainer}>
                <Text style={styles.priceText}>{price}</Text>
                </View>
            </View>
        </TouchableOpacity>
        );
    };

    return(
        <View style={styles.container}>
        <Appbar.Header style={{backgroundColor: COLORS.primary}}>
            <Appbar.Content title='Transaction' titleStyle={styles.header}/>
        </Appbar.Header>

        <FlatList data={transacs} keyExtractor={item => item._id} renderItem={renderItem}
            style={styles.list}/>
        <FAB style={styles.fab}
        icon='plus'
        color={COLORS.white}
        onPress={() => navigation.navigate('AddTransaction')}
        />
        </View>
       
     
    );
}
const styles = StyleSheet.create({
    status: {
         fontWeight: 'bold',
         color: COLORS.red,
    },
    text: {
        fontWeight: 'bold',
        marginBottom: 5
    },
    serviceName: {
        marginBottom: 5
    },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  card: {
        backgroundColor: COLORS.white,
        borderRadius: 8,
        elevation: 5,
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#eee',
        paddingHorizontal: 20,
        paddingVertical: 15,
        marginHorizontal: 20,
        marginTop: 10,
        marginBottom: 10
    },
  header: {
    fontWeight: 'bold',
    color: COLORS.white,
  },
   infoContainer: {
        flex: 1,
        flexDirection: 'row'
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
    right: 0,
    bottom: 0,
    position: 'absolute',
    backgroundColor: COLORS.primary,
    margin: 16
  },
  list: {
    flex: 1,
  },
  priceText: {
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  priceContainer: {
     alignItems: 'flex-end',
     justifyContent: 'center',
     minWidth: 40
  },
  information: {
    flex: 1,
    paddingRight: 10,
  }
});

export default TransactionScreen;