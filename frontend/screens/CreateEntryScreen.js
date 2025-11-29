import React, {useState} from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet } from 'react-native';
import theme from '../styles/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { post } from '../services/api';

export default function CreateEntryScreen({ navigation }){
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');

  async function handleSave(){
    const token = await AsyncStorage.getItem('token');
    const res = await post('/entries', { nome, data, hora }, token);
    if (res._id) {
      Alert.alert('Salvo');
      navigation.goBack();
    } else {
      Alert.alert('Erro', res.msg || 'Erro ao salvar');
    }
  }

  return (
    <View style={styles.container}>
      <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome}/>
      <TextInput placeholder="Data (YYYY-MM-DD)" style={styles.input} value={data} onChangeText={setData}/>
      <TextInput placeholder="Hora (HH:mm)" style={styles.input} value={hora} onChangeText={setHora}/>
      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={{color:theme.colors.white}}>Salvar Entrada</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{flex:1, padding:20, backgroundColor: theme.colors.white},
  input:{borderWidth:1, borderColor:theme.colors.navy, padding:10, marginBottom:10, borderRadius:6},
  btn:{backgroundColor:theme.colors.navy, padding:12, alignItems:'center', borderRadius:6}
});
