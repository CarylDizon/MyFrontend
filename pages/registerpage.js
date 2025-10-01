import { View, Text, Button } from 'react-native';
import StyleSheet from '../styles';
import {useState} from 'react';
import { TextInput } from 'react-native-web';

export default function Registerpage({navigation}) {
const[formData, setFormData] = useState({
    first_name:"",
    last_name:"",
    email:"",
    password:"",
    gender:""
});

const handleChange=(field,value)=>{
    setFormData({...formData,[field]:value});
;}

    return(
        <View style={StyleSheet.container}>
            <Text style={StyleSheet.text}>User Registration</Text>

            <TextInput
            style={StyleSheet.text}
            placeholder='First Name'
            value={formData.first_name}
            onChangeText={(text)=> handleChange("first_name",text)}/>

            <TextInput
            style={StyleSheet.text}
            placeholder='Last Name'
            value={formData.last_name}
            onChangeText={(text)=> handleChange("last_name",text)}/>

            <TextInput
            style={StyleSheet.text}
            placeholder='Email'
            value={formData.email}
            onChangeText={(text)=> handleChange("email",text)}/>

            <TextInput
            style={StyleSheet.text}
            placeholder='Password'
            value={formData.password}
            onChangeText={(text)=> handleChange("password",text)}/>

            <TextInput
            style={StyleSheet.text}
            placeholder='Gender'
            value={formData.gender}
            onChangeText={(text)=> handleChange("gender",text)}/>

            <Button
            title="Review and Submit"
            onPress={()=> navigation.navigate("Review",{formData})}/>
        </View>



    )
}