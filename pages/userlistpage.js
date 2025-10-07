import {View, Text, FlatList} from 'react-native';
import axios from 'axios';
import {useState, useEffect} from 'react';
import {StyleSheet} from '../styles';

export default function UserListPage() {
    const[users, setUsers] = useState([]); 

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/registration/api/users")
        .then((response) => {
            setUsers(response.data);
        })
        .catch((error) => {
            console.error(error);
        });
    },[]
    );
    return(
        <View style={StyleSheet.container}>
            <Text style={StyleSheet.text}>Registered Users</Text>
            <FlatList
            data={users}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({item}) => (
                <View style={StyleSheet.container}>
                    <Text style={StyleSheet.text}>Firstname: {item.first_name}</Text>
                    <Text style={StyleSheet.text}>Lastname: {item.last_name}</Text>
                    <Text style={StyleSheet.text}>Email: {item.email}</Text>
                    <Text style={StyleSheet.text}>Gender: {item.gender}</Text>
                </View>
            )}/>
        </View>
    )
}