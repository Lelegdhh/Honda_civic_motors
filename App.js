import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert} from 'react-native';

export default function App() {
  const [pagina, setPagina] = useState('home');
  
  return (
    <SafeAreaView style={styles.container}>
     <Header pagina={pagina} setPagina={setPagina} /> 
     <ScrollView contentContainerStyle={styles.content} > 
      {pagina === 'home' && <Home />}
      {pagina === 'sobre' && <Sobre />}
      {pagina === 'servicos' && <Servicos />}
      {pagina === 'contato' && <Contato />}
     </ScrollView>
     <Footer/>
    </SafeAreaView>
  );
}

function Header({pagina, setPagina}) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Honda Civic Motors</Text>
       <View style={styles.nav}>
        {['home','sobre','servicos','contato'].map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.navButton, pagina === p && styles.navButtonActive]}
            onPress={()=>setPagina(p)}
          >
            <Text style={styles.navButtonText}>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function Home() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Bem-vindo à Honda Civic Motors</Text>
      <Text>Aqui você encontra os melhores serviços para seu veículo.</Text>
    </View>
  );
}

function Sobre() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Sobre Nós</Text>
      <Text>Honda Civic Motors, o objetivo é mostrar que estilo e performance podem andar juntos, rebaixado é arte em movimento.</Text>
    </View>
  );
}

function Servicos() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Serviços</Text>
      <Text>Encontre aqui os melhores carros rebaixados.</Text>
    </View>
  );
}

function Contato() {
  const [nome, setNome] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [mensagem, setMensagem] = React.useState('');
  
  function enviar() {
    if (!nome || !email || !mensagem) {
      Alert.alert('Erro', 'Por favor preencha todos os campos.');
      return;
    }
     Alert.alert('Mensagem enviada', `obrigada, ${nome}! Retornaremos em breve.`);
     setNome('');
     setEmail('');
     setMensagem('');
  }

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Contato</Text>
      <Text>Envie sua mensagem para nós.</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Mensagem"
        value={mensagem}
        onChangeText={setMensagem}
      />
      <TouchableOpacity style={styles.button} onPress={enviar}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>
    </View>
  );
}

function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={{color: 'white'}}>2025Honda Civic Motors. Todos os direitos reservados.</Text>
    </View>
  );
}
 const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: '#f4f7fa'},
  header: {backgroundColor: '#004080',padding: 15,alignItems: 'center',alignContent: 'center'},
  headerTitle: {color: 'white',fontSize: 24,fontWeight: 'bold', marginBottom: 10},
  nav: {flexDirection: 'row',justifyContent: 'space-around'},
  navButton: {paddingVertical: 8,paddingHorizontal: 12,borderRadius:4},
  navButtonActive: {backgroundColor: '#0066cc'},
  navButtonText: {color: 'white', fontWeight: 'bold'},
  content:{ padding:20, flexGrow: 1 },
  section: {marginBottom: 20 },
  title: {fontSize: 20,fontWeight: 'bold', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 4,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#004080',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {color: 'white', fontWeight: 'bold', fontSize: 16},
  footer: {backgroundColor: '#00264d',padding: 15, alignItems: 'center'},

  
});