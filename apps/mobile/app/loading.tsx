import {View, ActivityIndicator, Text} from "react-native";

export default function loading() {
    return (
        <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
            <Text>Loading...</Text>
            <ActivityIndicator size="large"></ActivityIndicator>
        </View>
    )
}