import {View, Text, Button, Alert} from 'react-native';
import StyleSheet from '../styles';
import axios from 'axios';

export default function Reviewpage({route, navigation}){
    const {formData}=route.params;

    const handleSubmit = async () => {
        try {
            const response = await axios.post("http://127.0.0.1:8000/registration/api/register", formData
            );
            Alert.alert("Success", "User registered successfully");
            navigation.getBack();
        }catch(error){
            Alert.alert("Error", JSON.stringify(error.response?.data || "Something went wrong"));
        }
    };
    return(
        <View style={StyleSheet.container}>
            <Text style={StyleSheet.text}>Review Information</Text>

            <Text style={StyleSheet.text}>Firstname: {formData.first_name}</Text>
            <Text style={StyleSheet.text}>Lastname: {formData.last_name}</Text>
            <Text style={StyleSheet.text}>Email: {formData.email}</Text>
            <Text style={StyleSheet.text}>Password: {formData.password}</Text>
            <Text style={StyleSheet.text}>Gender: {formData.gender}</Text>

            <Button 
            title="Go back to edit"
            onPress={() => navigation.goBack()}/>
            <Button 
            title="Submit"
            onPress={handleSubmit}/>
        </View>
    )
}