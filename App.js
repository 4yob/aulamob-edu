import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";

export default function App() {
  //Estados: o que o usuário digita e o nome salvo
  const [nome, setNome] = useState("");
  const [nomeSalvo, setNomeSalvo] = useState("");

  //Busca o nome salvo quando o app abre
  useEffect(() => {
    async function buscarNome() {
      const nomeGuardado = await AsyncStorage.getItem("nomeUsuario");
      if (nomeGuardado) {
        setNomeSalvo(nomeGuardado);
      }
    }
    buscarNome();
  }, []);

  //Função para salvar o nome
  const salvarNome = async () => {
    if (nome === "") {
      alert("Digite um nome primeiro!");
      return;
    }
    await AsyncStorage.setItem("nomeUsuario", nome);
    setNomeSalvo(nome);
    setNome(""); //Limpa o campo
    alert("Nome salvo com sucesso!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.titulo}>Meu Primeiro App!!! 📱</Text>
      {/* Mostra o nome salvo */}
      <Text style={styles.texto}>
        {nomeSalvo ? `Olá, ${nomeSalvo}!` : "Nenhum nome salvo."}
      </Text>
      {/* Campo para digitar */}
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />
      {/* Botão para salvar */}
      <TouchableOpacity
        style={styles.button}
        title="Salvar Nome"
        onPress={salvarNome}
      >
        <Text style={styles.texto2}>Salvar Nome</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  texto: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
  texto2: {
    fontSize: 15,
    fontWeight: 600,
    textAlign: "center",
    color: "white",
  },
  input: {
    width: 300,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
  button: {
    display: 'flex',
    width: 200,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  }
});
