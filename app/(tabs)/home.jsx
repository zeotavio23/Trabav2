import { useEffect, useState } from "react";
import { View, Text, Dimensions, ScrollView } from "react-native";
import { PieChart } from "react-native-chart-kit";
import { listarLancamentos } from "../_services/lancamentos";

export default function Home() {
  const [entradas, setEntradas] = useState(0);
  const [saidas, setSaidas] = useState(0);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    try {
      const dados = await listarLancamentos();

      let totalEntradas = 0;
      let totalSaidas = 0;

      if (Array.isArray(dados)) {
        dados.forEach((item) => {
          if (item.tipo === "C") totalEntradas += Number(item.valor);
          if (item.tipo === "D") totalSaidas += Number(item.valor);
        });
      }

      setEntradas(totalEntradas);
      setSaidas(totalSaidas);
    } catch (err) {
      console.log("Erro:", err);
    } finally {
      setCarregado(true);
    }
  }

  const saldo = entradas - saidas;

  const data = [
    {
      name: "Entradas",
      value: entradas,
      color: "#4CAF50",
      legendFontColor: "#333",
      legendFontSize: 15,
    },
    {
      name: "Saídas",
      value: saidas,
      color: "#F44336",
      legendFontColor: "#333",
      legendFontSize: 15,
    },
  ];

  const temDados = entradas > 0 || saidas > 0;

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        alignItems: "center",
        paddingVertical: 30,
        backgroundColor: "#FFF",
      }}
    >
      <View
        style={{
          backgroundColor: "#1976D2",
          padding: 20,
          borderRadius: 12,
          width: "90%",
          marginBottom: 30,
        }}
      >
        <Text style={{ color: "#FFF", fontSize: 20, textAlign: "center" }}>
          Saldo Atual
        </Text>

        <Text
          style={{
            color: saldo >= 0 ? "#C8E6C9" : "#FFCDD2",
            fontSize: 30,
            fontWeight: "bold",
            textAlign: "center",
            marginTop: 10,
          }}
        >
          R$ {saldo.toFixed(2)}
        </Text>
      </View>

      {!carregado ? (
        <Text>Carregando...</Text>
      ) : temDados ? (
        <PieChart
          data={data}
          width={Dimensions.get("window").width - 20}
          height={240}
          chartConfig={{ color: () => "#000" }}
          accessor="value"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
      ) : (
        <Text style={{ color: "#777" }}>Nenhum lançamento encontrado.</Text>
      )}
    </ScrollView>
  );
}


