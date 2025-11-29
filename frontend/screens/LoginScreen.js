import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import theme from '../styles/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { post } from '../services/api';

export default function LoginScreen({ navigation }){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin(){
    try {
      const res = await post('/auth/login', { email, password });
      if (res.token) {
        await AsyncStorage.setItem('token', res.token);
        navigation.replace('Entries');
      } else {
        Alert.alert('Erro', res.msg || 'Falha login');
      }
    } catch (err) { Alert.alert('Erro', 'Servidor'); console.error(err); }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kozzy - Controle de Acesso</Text>
      <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} autoCapitalize='none'/>
      <TextInput style={styles.input} placeholder="Senha" secureTextEntry value={password} onChangeText={setPassword}/>
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.btnText}>Entrar</Text>
      </TouchableOpacity>
      <View style={{flexDirection:'row', marginTop:12}}>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={{color:theme.colors.red}}>Criar conta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{marginLeft:20}} onPress={() => navigation.navigate('About')}>
          <Text style={{color:theme.colors.navy}}>Sobre</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{flex:1, justifyContent:'center', alignItems:'center', padding:20, backgroundColor: theme.colors.white},
  title:{fontSize:20, marginBottom:20, color: theme.colors.navy, fontWeight:'bold'},
  input:{width:'100%', borderWidth:1, borderColor:theme.colors.navy, padding:10, marginBottom:10, borderRadius:6},
  button:{backgroundColor: theme.colors.navy, padding:12, borderRadius:6, width:'100%', alignItems:'center'},
  btnText:{color:theme.colors.white, fontWeight:'bold'}
});
