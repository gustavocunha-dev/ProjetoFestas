import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

function FestaJunina() {
    let img1 = { uri: "https://i.pinimg.com/736x/d2/8f/55/d28f5549694a3c3363d8fa69912dc688.jpg" };
    let autor = "Gustavo Ribeiro";
    let data = "dd/mm/aaaa";

    return (
        <View style={estilos.fundo}>
            <View style={estilos.cabecalho}>
                <Image source={img1} style={estilos.imagem} />
                <Text style={estilos.titulo}>Festa Junina</Text>
                <Text style={estilos.subTitulo}>Curiosidades & História</Text>
            </View>
            <ScrollView style={estilos.corpo}>
                <Text style={estilos.secaoTitulo}>Origem da Festa Junina</Text>
                <Text style={estilos.texto}>
                    A Festa Junina tem origem nas celebrações europeias do solstício
                    de verão, trazidas ao Brasil pelos colonizadores portugueses no
                    século XVI. A festa foi sendo adaptada à cultura brasileira,
                    especialmente no Nordeste.
                </Text>
                <Text style={estilos.secaoTitulo}>Por que "Junina"?</Text>
                <Text style={estilos.texto}>
                    O nome vem do mês de junho, quando são celebrados:{"\n\n"}
                    • Santo Antônio — 13 de junho;{"\n"}
                    • São João — 24 de junho;{"\n"}
                    • São Pedro — 29 de junho.
                </Text>
                <Text style={estilos.secaoTitulo}>Tradições e Costumes</Text>
                <Text style={estilos.texto}>
                    • Quadrilha — dança típica com casais caipiras;{"\n\n"}
                    • Fogueira — simboliza o calor da festa;{"\n\n"}
                    • Balões coloridos — decoram ruas e salões;{"\n\n"}
                    • Forró — ritmo musical marcante.
                </Text>
                <Text style={estilos.secaoTitulo}>Comidas Típicas</Text>
                <Text style={estilos.texto}>
                    • Milho cozido e assado;{"\n"}
                    • Canjica e pamonha;{"\n"}
                    • Pé-de-moleque e amendoim;{"\n"}
                    • Bolo de milho e quentão.
                </Text>
                <Text style={estilos.secaoTitulo}>Curiosidades</Text>
                <Text style={estilos.texto}>
                    • Segunda maior festa popular do Brasil.{"\n\n"}
                    • O forró é Patrimônio Cultural Imaterial do Brasil.{"\n\n"}
                    • Caruaru (PE) é a capital mundial do forró.
                </Text>
            </ScrollView>
            <View style={estilos.rodape}>
                <Text style={estilos.rodapeTexto}>{autor}</Text>
                <Text style={estilos.rodapeTexto}>{data}</Text>
            </View>
        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: { flex: 1, backgroundColor: '#e65100' },
    cabecalho: { backgroundColor: '#fff8e1', alignItems: 'center', padding: 10 },
    imagem: { width: 200, height: 200, borderRadius: 100, borderWidth: 4, borderColor: '#e65100' },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#e65100', marginTop: 8 },
    subTitulo: { fontSize: 16, color: '#555', marginBottom: 5 },
    corpo: { flex: 1, backgroundColor: '#fff8e1', padding: 15, margin: 5, borderRadius: 8 },
    secaoTitulo: { fontSize: 18, fontWeight: 'bold', color: '#bf360c', marginTop: 15, marginBottom: 5 },
    texto: { fontSize: 14, color: '#333', textAlign: 'justify', lineHeight: 22 },
    rodape: { backgroundColor: '#fff8e1', alignItems: 'center', padding: 10 },
    rodapeTexto: { fontSize: 13, color: '#555' },
});

export default FestaJunina;