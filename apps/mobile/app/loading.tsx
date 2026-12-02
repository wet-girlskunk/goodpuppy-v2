import {View, ActivityIndicator} from "react-native";

export default function loading() {
    return (
        <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
            <h1>Loading...</h1>
            <ActivityIndicator size="large"></ActivityIndicator>
        </View>
    )
}