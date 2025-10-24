import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet
} from "react-native";
import { Buscar } from "../service/api";
import Card from "../components/Card";

export default function PesquisaScreen({ navigation }) {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [pagina, setPagina] = useState(1);
  const [paginasTotais, setPaginasTotais] = useState(1);

  const buscarFilmes = async (resetar = true) => {
    if (!texto.trim()) return;

    if (resetar) {
      setPagina(1);
      setLista([]);
    }

    setCarregando(true);
    try {
      const resposta = await Buscar(texto, resetar ? 1 : pagina);
      const novosResultados = resposta.results;

      setLista((antigos) =>
        resetar ? novosResultados : [...antigos, ...novosResultados]
      );

      setPaginasTotais(resposta.total_pages);
    } catch (err) {
      console.error("Erro ao buscar:", err);
    } finally {
      setCarregando(false);
    }
  };

  const carregarMais = () => {
    if (!carregando && pagina < paginasTotais) {
      setPagina((atual) => atual + 1);
    }
  };

  useEffect(() => {
    if (pagina > 1) buscarFilmes(false);
  }, [pagina]);

  const renderItem = ({ item }) => (
    <Card
      movie={item}
      onPress={() => navigation.navigate("Detalhes", { id: item.id })}
    />
  );

  return (
    <View style={estilos.fundo}>
      <View style={estilos.areaBusca}>
        <TextInput
          placeholder="Digite o nome do filme..."
          placeholderTextColor="#B0B0B0"
          style={estilos.campo}
          value={texto}
          onChangeText={setTexto}
        />
        <TouchableOpacity style={estilos.botao} onPress={() => buscarFilmes(true)}>
          <Text style={estilos.textoBotao}>Pesquisar</Text>
        </TouchableOpacity>
      </View>

      {carregando && lista.length === 0 ? (
        <View style={estilos.centralizar}>
          <ActivityIndicator size="large" color="#FF6F00" />
        </View>
      ) : lista.length === 0 ? (
        <Text style={estilos.vazio}>Nenhum resultado encontrado.</Text>
      ) : (
        <FlatList
          data={lista}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          onEndReached={carregarMais}
          onEndReachedThreshold={0.5}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      {carregando && lista.length > 0 && (
        <ActivityIndicator size="large" color="#FF6F00" style={{ marginVertical: 20 }} />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    padding: 16,
  },
  areaBusca: {
    marginBottom: 14,
  },
  campo: {
    backgroundColor: "#1C1C1C",
    color: "#FFF",
    fontSize: 16,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: "#FF6F00",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  textoBotao: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  centralizar: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  vazio: {
    color: "#EEE",
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
  },
});
