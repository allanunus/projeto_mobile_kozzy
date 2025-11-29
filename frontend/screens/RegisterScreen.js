import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import theme from '../styles/theme';
import { post } from '../services/api';

export default function RegisterScreen({ navigation }){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleRegister(){
    try {
      const res = await post('/auth/register', { name, email, password });
      if (res.msg === 'Registrado com sucesso') {
        Alert.alert('Sucesso', 'Conta criada! Faça login.');
        navigation.goBack();
      } else {
        Alert.alert('Erro', res.msg || 'Falha');
      }
    } catch (err) { Alert.alert('Erro', 'Servidor'); console.error(err); }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar Conta</Text>
      <TextInput style={styles.input} placeholder="Nome completo" value={name} onChangeText={setName}/>
      <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} autoCapitalize='none'/>
      <TextInput style={styles.input} placeholder="Senha" secureTextEntry value={password} onChangeText={setPassword}/>
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.btnText}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{flex:1, justifyContent:'center', alignItems:'center', padding:20, backgroundColor: theme.colors.white},
  title:{fontSize:20, marginBottom:20, color: theme.colors.navy, fontWeight:'bold'},
  input:{width:'100%', borderWidth:1, borderColor:theme.colors.navy, padding:10, marginBottom:10, borderRadius:6},
  button:{backgroundColor:theme.colors.red, padding:12, borderRadius:6, width:'100%', alignItems:'center'},
  btnText:{color:theme.colors.white, fontWeight:'bold'}
});
