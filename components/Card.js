import React from "react";
import { TouchableOpacity, View, Image, Text, StyleSheet } from "react-native";
import { PosterUrl } from "../service/api";

export default function FilmeCard({ movie, onPress }) {
  const poster = PosterUrl(movie);
  const nota = movie.vote_average ? movie.vote_average.toFixed(1) : "0.0";

  return (
    <TouchableOpacity style={estilos.container} onPress={() => onPress(movie)}>
      <Image source={{ uri: poster }} style={estilos.poster} />
      <View style={estilos.conteudo}>
        <Text style={estilos.nome}>{movie.title}</Text>
        <Text style={estilos.data}>
          🎬 Lançamento: {movie.release_date || "Data desconhecida"}
        </Text>
        <Text numberOfLines={3} style={estilos.descricao}>
          {movie.overview || "Nenhuma descrição disponível."}
        </Text>
        <Text style={estilos.avaliacao}>⭐ {nota}</Text>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#121212",
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 4,
  },
  poster: {
    width: 95,
    height: 145,
    borderRadius: 6,
    marginRight: 12,
  },
  conteudo: {
    flex: 1,
    justifyContent: "space-between",
  },
  nome: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 4,
  },
  data: {
    color: "#BBBBBB",
    fontSize: 14,
    marginBottom: 6,
  },
  descricao: {
    color: "#CCCCCC",
    fontSize: 13,
    lineHeight: 18,
  },
  avaliacao: {
    marginTop: 6,
    fontSize: 15,
    color: "#FFB300",
    fontWeight: "bold",
  },
});
