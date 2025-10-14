import {View, Text, FlatList, Button, Alert} from 'react-native';
import axios from 'axios';
import {useState, useEffect} from 'react';
import StyleSheet from '../styles';

export default function UserListPage({navigation}) {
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

    const handleEdit = (user) => {
        navigation.navigate("EditUser", {user});
    }

    const handleDelete = (id) => {
        // Alert.alert(
        //     "Confirm Delete",
        //     "Are you sure you want to delete?",
        //     (
        //         {text: "Cancel", style: "cancel"},
        //         {
        //             text: "Delete", 
        //             style: "destructive", 
        //             onPress: () => {
        //                 axios.delete(`http://127.0.0.1:8000/registration/api/users/${id}/`)
        //                 .then(() => {
        //                     Alert.alert("Success", "User deleted successfully");
        //             })
        //             .catch((error) => {
        //                 Alert.alert("Error", "Failed to delete user");
        //             });
        //         },}
        //     )
        // );
            axios.delete(`http://127.0.0.1:8000/registration/api/users/${id}/`)
    };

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
                    <View style ={StyleSheet.container}>
                        <Button 
                        color="#69d189ff"
                        title="Edit" 
                        onPress={() => handleEdit(item)}/>
                        <Button 
                        title="Delete"
                        color="#d68080ff"
                        onPress={() => handleDelete(item.id)}/>
                        
                    </View>
                </View>
            )}/>
        </View>
    )
}
