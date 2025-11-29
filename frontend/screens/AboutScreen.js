import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../styles/theme';

export default function AboutScreen(){
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Grupo 4 - Kozzy Controle de Acesso</Text>
      <Text style={styles.subtitle}>Membros (Nome completo):</Text>
      <Text style={styles.member}>Maria Eduarda Torres Pereira</Text>
      <Text style={styles.member}>Joaquim Diglio</Text>
      <Text style={styles.member}>Isabella Monsalles Barbosa</Text>
      <Text style={styles.member}>Allana Aparecida Rizzo Ribeiro</Text>

      <Text style={{marginTop:20}}>Projeto simplificado: CRUD de entradas, login/cadastro e rotas.</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{flex:1, padding:20, backgroundColor: theme.colors.white},
  title:{fontSize:18, color:theme.colors.navy, fontWeight:'bold', marginBottom:8},
  subtitle:{fontWeight:'bold', color:theme.colors.red, marginBottom:8},
  member:{marginBottom:6}
});
