import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

function Carnaval() {
    let img1 = { uri: "https://prefeitura.rio/wp-content/uploads/2020/03/Carnaval-Balan%C3%A7o.jpg" };
    let autor = "Gustavo Ribeiro";
    let data = "22/05/2026";

    return (
        <View style={estilos.fundo}>
            <View style={estilos.cabecalho}>
                <Image source={img1} style={estilos.imagem} />
                <Text style={estilos.titulo}>Carnaval</Text>
                <Text style={estilos.subTitulo}>Curiosidades & História</Text>
            </View>
            <ScrollView style={estilos.corpo}>
                <Text style={estilos.secaoTitulo}>Origem do Carnaval</Text>
                <Text style={estilos.texto}>
                    O Carnaval é uma das festas mais populares do mundo e tem origens
                    que remontam às antigas civilizações. Acredita-se que surgiu das
                    festas pagãs de celebração da chegada da primavera, como as
                    Saturnálias romanas e as festas em homenagem ao deus Dionísio na
                    Grécia Antiga.
                </Text>
                <Text style={estilos.secaoTitulo}>Carnaval no Brasil</Text>
                <Text style={estilos.texto}>
                    O Carnaval chegou ao Brasil com os colonizadores portugueses no
                    século XVII. Com o tempo, a festa foi incorporando elementos das
                    culturas africana e indígena, transformando-se numa celebração
                    única e vibrante.
                </Text>
                <Text style={estilos.secaoTitulo}>O Sambódromo</Text>
                <Text style={estilos.texto}>
                    O Sambódromo do Rio de Janeiro, projetado por Oscar Niemeyer e
                    inaugurado em 1984, é o palco dos desfiles das escolas de samba
                    mais famosas do mundo.
                </Text>
                <Text style={estilos.secaoTitulo}>Curiosidades</Text>
                <Text style={estilos.texto}>
                    • O Carnaval de Veneza é um dos mais antigos do mundo.{"\n\n"}
                    • "Carnaval" vem do latim "carne vale" — adeus à carne.{"\n\n"}
                    • O Brasil gasta bilhões por ano com o Carnaval.{"\n\n"}
                    • Fantasias elaboradas podem custar mais de R$ 10.000.
                </Text>
                <Text style={estilos.secaoTitulo}>Ritmos do Carnaval</Text>
                <Text style={estilos.texto}>
                    • Samba – Rio de Janeiro;{"\n"}
                    • Axé – Salvador;{"\n"}
                    • Frevo – Recife e Olinda;{"\n"}
                    • Maracatu – Pernambuco.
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
    fundo: { flex: 1, backgroundColor: '#2e7d32' },
    cabecalho: { backgroundColor: '#fff9c4', alignItems: 'center', padding: 10 },
    imagem: { width: 200, height: 200, borderRadius: 100, borderWidth: 4, borderColor: '#2e7d32' },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#2e7d32', marginTop: 8 },
    subTitulo: { fontSize: 16, color: '#555', marginBottom: 5 },
    corpo: { flex: 1, backgroundColor: '#f1f8e9', padding: 15, margin: 5, borderRadius: 8 },
    secaoTitulo: { fontSize: 18, fontWeight: 'bold', color: '#1b5e20', marginTop: 15, marginBottom: 5 },
    texto: { fontSize: 14, color: '#333', textAlign: 'justify', lineHeight: 22 },
    rodape: { backgroundColor: '#fff9c4', alignItems: 'center', padding: 10 },
    rodapeTexto: { fontSize: 13, color: '#555' },
});

export default Carnaval;