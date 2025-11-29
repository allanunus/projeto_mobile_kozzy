import React, {useEffect, useState} from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import theme from '../styles/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { get, del } from '../services/api';

export default function EntriesListScreen({ navigation }){
  const [entries, setEntries] = useState([]);
  const [qNome, setQNome] = useState('');
  const [qData, setQData] = useState('');

  useEffect(()=> {
    const unsubscribe = navigation.addListener('focus', fetchEntries);
    return unsubscribe;
  }, [navigation]);

  async function fetchEntries(){
    const token = await AsyncStorage.getItem('token');
    const params = [];
    if (qNome) params.push('nome='+encodeURIComponent(qNome));
    if (qData) params.push('data='+encodeURIComponent(qData));
    const path = '/entries' + (params.length ? '?' + params.join('&') : '');
    const res = await get(path, token);
    if (!res.msg) setEntries(res);
  }

  async function handleDelete(id){
    const token = await AsyncStorage.getItem('token');
    const res = await del('/entries/' + id, token);
    if (res.msg === 'Deletado') {
      Alert.alert('Removido');
      fetchEntries();
    } else Alert.alert('Erro', res.msg || 'erro');
  }

  return (
    <View style={{flex:1, padding:12, backgroundColor: theme.colors.gray}}>
      <View style={{flexDirection:'row', marginBottom:8}}>
        <TextInput placeholder="Buscar por nome" value={qNome} onChangeText={setQNome} style={styles.input} />
        <TextInput placeholder="Data YYYY-MM-DD" value={qData} onChangeText={setQData} style={[styles.input, {marginLeft:8}]} />
      </View>

      <View style={{flexDirection:'row', marginBottom:10}}>
        <TouchableOpacity style={[styles.btn, {backgroundColor: theme.colors.navy}]} onPress={fetchEntries}>
          <Text style={styles.btnText}>Filtrar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, {backgroundColor: theme.colors.red, marginLeft:8}]} onPress={() => navigation.navigate('Create')}>
          <Text style={styles.btnText}>Criar Entrada</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, {backgroundColor: theme.colors.white, marginLeft:8, borderWidth:1, borderColor:theme.colors.navy}]} onPress={() => navigation.navigate('About')}>
          <Text style={{color:theme.colors.navy}}>Sobre</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={entries}
        keyExtractor={(item)=> item._id}
        renderItem={({item}) => (
          <View style={styles.item}>
            <View>
              <Text style={{fontWeight:'bold'}}>{item.nome}</Text>
              <Text>Data: {item.data}  Hora: {item.hora}</Text>
            </View>
            <TouchableOpacity onPress={() => handleDelete(item._id)} style={styles.delBtn}>
              <Text style={{color:theme.colors.white}}>Deletar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  input:{flex:1, borderWidth:1, borderColor:theme.colors.navy, padding:8, borderRadius:6, backgroundColor:theme.colors.white},
  btn:{padding:10, borderRadius:6, alignItems:'center'},
  btnText:{color: theme.colors.white, fontWeight:'bold'},
  item:{flexDirection:'row', justifyContent:'space-between', padding:12, backgroundColor:theme.colors.white, borderRadius:6, marginBottom:8},
  delBtn:{backgroundColor:theme.colors.red, padding:8, borderRadius:6}
});
