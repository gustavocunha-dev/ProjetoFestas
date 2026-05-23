import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

function Halloween() {
    let img1 = { uri: "https://t4.ftcdn.net/jpg/08/30/29/73/240_F_830297351_XHx7fSHydqlaFUbXml8Fcq5L1y4LhVlx.jpg" };
    let autor = "Gustavo Ribeiro";
    let data = "dd/mm/aaaa";

    return (
        <View style={estilos.fundo}>
            <View style={estilos.cabecalho}>
                <Image source={img1} style={estilos.imagem} />
                <Text style={estilos.titulo}>Halloween</Text>
                <Text style={estilos.subTitulo}>Curiosidades & História</Text>
            </View>
            <ScrollView style={estilos.corpo}>
                <Text style={estilos.secaoTitulo}>Origem do Halloween</Text>
                <Text style={estilos.texto}>
                    O Halloween tem origem na antiga festa celta chamada Samhain,
                    celebrada há mais de 2.000 anos. Os celtas acreditavam que no
                    dia 31 de outubro a fronteira entre o mundo dos vivos e dos
                    mortos se tornava mais tênue.
                </Text>
                <Text style={estilos.secaoTitulo}>A Influência Cristã</Text>
                <Text style={estilos.texto}>
                    A Igreja Católica instituiu o dia 1º de novembro como Dia de
                    Todos os Santos. A noite anterior — "All Hallows' Eve" — com
                    o tempo virou "Halloween".
                </Text>
                <Text style={estilos.secaoTitulo}>Tradições e Costumes</Text>
                <Text style={estilos.texto}>
                    • Trick or Treat — crianças fantasiadas pedem doces;{"\n\n"}
                    • Jack-o'-lantern — abóboras esculpidas;{"\n\n"}
                    • Fantasias — bruxas, vampiros, zumbis;{"\n\n"}
                    • Casas assombradas — atrações de terror.
                </Text>
                <Text style={estilos.secaoTitulo}>A Abóbora de Halloween</Text>
                <Text style={estilos.texto}>
                    A Jack-o'-lantern vem de uma lenda irlandesa sobre Jack, que
                    enganou o diabo. Os irlandeses substituíram o nabo pela
                    abóbora ao chegar nos EUA.
                </Text>
                <Text style={estilos.secaoTitulo}>Curiosidades</Text>
                <Text style={estilos.texto}>
                    • Segunda festa mais comercial dos EUA.{"\n\n"}
                    • Laranja representa o outono; preto simboliza a morte.{"\n\n"}
                    • No Brasil ganhou popularidade nos anos 1990.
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
    fundo: { flex: 1, backgroundColor: '#212121' },
    cabecalho: { backgroundColor: '#ff6f00', alignItems: 'center', padding: 10 },
    imagem: { width: 200, height: 200, borderRadius: 100, borderWidth: 4, borderColor: '#212121' },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#212121', marginTop: 8 },
    subTitulo: { fontSize: 16, color: '#333', marginBottom: 5 },
    corpo: { flex: 1, backgroundColor: '#fff3e0', padding: 15, margin: 5, borderRadius: 8 },
    secaoTitulo: { fontSize: 18, fontWeight: 'bold', color: '#e65100', marginTop: 15, marginBottom: 5 },
    texto: { fontSize: 14, color: '#333', textAlign: 'justify', lineHeight: 22 },
    rodape: { backgroundColor: '#ff6f00', alignItems: 'center', padding: 10 },
    rodapeTexto: { fontSize: 13, color: '#212121' },
});

export default Halloween;