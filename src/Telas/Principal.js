import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

function Principal({ navigation }) {
    let img1 = { uri: "https://cdn.pixabay.com/photo/2019/06/26/09/52/shit-image-4300034_1280.jpg" };
    let autor = "Gustavo Ribeiro";
    let data = "dd/mm/aaaa";

    return (
        <View style={estilos.fundo}>

            {/* CABEÇALHO */}
            <View style={estilos.cabecalho}>
                <Image source={img1} style={estilos.imagem} />
                <Text style={estilos.titulo}>Tela Principal</Text>
                <Text style={estilos.subTitulo}>Stack Navigation</Text>
                <Text style={estilos.subTitulo}>DSV Mobile</Text>
            </View>

            {/* CORPO */}
            <View style={estilos.corpo}>
                <Text style={estilos.secaoTitulo}>Curiosidades</Text>
                <TouchableOpacity style={estilos.botao}
                    onPress={() => navigation.navigate('Carnaval')}>
                    <Text style={estilos.botaoTexto}>🎭 Carnaval</Text>
                </TouchableOpacity>
                <TouchableOpacity style={estilos.botao}
                    onPress={() => navigation.navigate('FestaJunina')}>
                    <Text style={estilos.botaoTexto}>🎆 Festa Junina</Text>
                </TouchableOpacity>
                <TouchableOpacity style={estilos.botao}
                    onPress={() => navigation.navigate('Halloween')}>
                    <Text style={estilos.botaoTexto}>🎃 Halloween</Text>
                </TouchableOpacity>
            </View>

            {/* RODAPÉ */}
            <View style={estilos.rodape}>
                <Text style={estilos.rodapeTexto}>{autor}</Text>
                <Text style={estilos.rodapeTexto}>{data}</Text>
            </View>

        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: { flex: 1, backgroundColor: '#0a0a0a' },
    cabecalho: { backgroundColor: '#1a1a2e', alignItems: 'center', padding: 15 },
    imagem: { width: 200, height: 200, borderRadius: 100, borderWidth: 4, borderColor: '#e94560' },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#e94560', marginTop: 10 },
    subTitulo: { fontSize: 16, color: '#aaaaaa', marginBottom: 3 },
    corpo: { flex: 1, backgroundColor: '#16213e', padding: 20, margin: 5, borderRadius: 8, alignItems: 'center' },
    secaoTitulo: { fontSize: 20, fontWeight: 'bold', color: '#e94560', marginBottom: 20, marginTop: 10 },
    botao: {
        backgroundColor: '#e94560',
        width: '85%',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#e94560',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 8,
    },
    botaoTexto: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    rodape: { backgroundColor: '#1a1a2e', alignItems: 'center', padding: 10 },
    rodapeTexto: { fontSize: 13, color: '#aaaaaa' },
});

export default Principal;