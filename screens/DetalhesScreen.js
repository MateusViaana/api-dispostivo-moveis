import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { Detalhes as getDetalhes, PosterUrl } from "../service/api";

export default function FilmeDetalhes({ route }) {
  const { id } = route.params;
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const buscarFilme = async () => {
      try {
        const resultado = await getDetalhes(id);
        setDados(resultado);
      } catch (err) {
        console.error("Erro ao buscar detalhes:", err);
      } finally {
        setCarregando(false);
      }
    };
    buscarFilme();
  }, [id]);

  if (carregando) {
    return (
      <View style={estilos.centralizado}>
        <ActivityIndicator size="large" color="#FF6F00" />
      </View>
    );
  }

  if (!dados) {
    return (
      <View style={estilos.centralizado}>
        <Text style={estilos.erro}>Não foi possível carregar o filme.</Text>
      </View>
    );
  }

  const poster = PosterUrl(dados);

  return (
    <ScrollView style={estilos.tela}>
      <View style={estilos.caixa}>
        <View style={estilos.linha}>
          <Image source={{ uri: poster }} style={estilos.poster} />
          <View style={estilos.textos}>
            <Text style={estilos.titulo}>{dados.title}</Text>
            <Text style={estilos.info}>📅 Lançamento: {dados.release_date}</Text>
            <Text style={estilos.info}>⏱️ Duração: {dados.runtime} min</Text>
            <Text style={estilos.info}>
              🎭 Gêneros: {dados.genres.map(g => g.name).join(", ")}
            </Text>
            <Text style={estilos.info}>
              🌍 Idioma: {dados.original_language.toUpperCase()}
            </Text>
            <Text style={estilos.avaliacao}>
              ⭐ {dados.vote_average.toFixed(1)} ({dados.vote_count} votos)
            </Text>
          </View>
        </View>
        <Text style={estilos.descricao}>{dados.overview}</Text>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    backgroundColor: "#0A0A0A",
    padding: 14,
  },
  caixa: {
    backgroundColor: "#1C1C1C",
    borderRadius: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  linha: {
    flexDirection: "row",
    marginBottom: 14,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 8,
    marginRight: 12,
  },
  textos: {
    flex: 1,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    color: "#C0C0C0",
    marginBottom: 4,
  },
  avaliacao: {
    color: "#FF6F00",
    fontWeight: "bold",
    marginTop: 6,
  },
  descricao: {
    color: "#CCCCCC",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "justify",
  },
  centralizado: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  erro: {
    color: "#E53935",
    fontSize: 16,
  },
});
