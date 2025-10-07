import { View, Text, Button } from 'react-native';
import StyleSheet from '../styles';

export default function Homepage({navigation}) {
    return(
        <View style={StyleSheet.container}>
            <Text style={StyleSheet.text}>Homepage</Text>

            <View style={StyleSheet.container}>
                <Button
                title="Register"
                style={StyleSheet.button}
                onPress={() => navigation.navigate('Register')}/>
                
            </View>

            <View>
                <Button
                title="View User"
                onPress={() => navigation.navigate('UserList')}/>
            </View>
        </View>
    )
}