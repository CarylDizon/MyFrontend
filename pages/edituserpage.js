import {View, Text, Button, TextInput} from 'react-native';
import {useState} from 'react';
import axios from 'axios';
import StyleSheet from '../styles';

export default function EditUserPage({route, nagivation}){
    const {user} = route.params;

    const [firstname, setFirstName] = useState(user.first_name);
    const [lastname, setLastName] = useState(user.last_name);
    const [user_email, setEmail] = useState(user.email);
    const [user_password, setUserPassword] = useState(user.password);
    const [user_gender, setUserGender] = useState(user.gender);

    const handleUpdate = () => {
        if (!firstname || !lastname || !user_email || !user_password || !user_gender) {
            window.alert("Error", "Please fill up all required fields");
            return;
        }

        axios
            .put(`http://127.0.0.1:8000/registration/api/users/${user.id}/`, {
                first_name: firstname,
                last_name: lastname,
                email: user_email,
                password: user_password,
                gender: user_gender,

            })
            .then(() => {
                window.alert("Success", "User updated Successfully!");
                navigation.goBack();
            })
            .catch(() => {
                console.error(error);
                window.alert("Error", "Failed to update");
            });
    };

    return(
        <View style={StyleSheet.container}>
            <Text style={StyleSheet.text}>Edit User</Text>

            <TextInput
            style={StyleSheet.text}
            value = {firstname}
            onChangeText={setFirstName}
            />

            <TextInput
            style={StyleSheet.text}
            value = {lastname}
            onChangeText={setLastName}
            />

            <TextInput
            style={StyleSheet.text}
            value = {user_email}
            onChangeText={setEmail}
            />

            <TextInput
            style={StyleSheet.text}
            value = {user_password}
            onChangeText={setUserPassword}
            />

            <TextInput
            style={StyleSheet.text}
            value = {user_gender}
            onChangeText={setUserGender}
            />

            <View>
                <Button
                color="#428842ff"
                title="Update Record"
                onPress={handleUpdate}/>
            </View>

        </View>
    )
}