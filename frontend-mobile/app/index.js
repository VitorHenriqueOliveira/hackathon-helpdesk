import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { listarChamados } from '../src/api';
import { STATUS } from '../src/status';

// Tela de listagem (rota "/")
export default function ListaChamados() {
  const [chamados, setChamados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const router = useRouter(); // usado para navegar até os detalhes

  async function carregar() {
    setErro('');
    try {
      setChamados(await listarChamados());
    } catch {
      setErro('Não foi possível conectar na API. Confira o endereço em src/api.js.');
    } finally {
      setCarregando(false);
    }
  }

  // Recarrega sempre que a tela aparece (ex.: ao voltar dos detalhes)
  useFocusEffect(useCallback(() => { carregar(); }, []));

  if (carregando) {
    return <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#0f9d8a" />;
  }

  return (
    <FlatList
      data={chamados}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.lista}
      refreshControl={<RefreshControl refreshing={false} onRefresh={carregar} />}
      ListHeaderComponent={erro ? <Text style={styles.erro}>{erro}</Text> : null}
      ListEmptyComponent={!erro ? <Text style={styles.vazio}>Nenhum chamado cadastrado.</Text> : null}
      renderItem={({ item }) => {
        const s = STATUS[item.status] ?? STATUS.ABERTO;
        return (
          <Pressable
            style={[styles.card, { borderLeftColor: s.cor }]}
            onPress={() => router.push(`/chamado/${item.id}`)}
          >
            <View style={styles.linha}>
              <Text style={styles.numero}>#{item.id}</Text>
              <Text style={[styles.selo, { color: s.cor, backgroundColor: s.fundo }]}>{s.rotulo}</Text>
            </View>
            <Text style={styles.titulo}>{item.titulo}</Text>
            <Text style={styles.solicitante}>Solicitante: {item.solicitante}</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  lista: { padding: 16, gap: 12 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, borderLeftWidth: 5, elevation: 2 },
  linha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  numero: { color: '#667085', fontWeight: '700' },
  selo: { fontSize: 12, fontWeight: '700', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999, overflow: 'hidden' },
  titulo: { fontSize: 17, fontWeight: '700', color: '#1d2433', marginTop: 8 },
  solicitante: { color: '#667085', marginTop: 4 },
  vazio: { textAlign: 'center', color: '#667085', marginTop: 40 },
  erro: { backgroundColor: '#fdecea', color: '#c0392b', padding: 12, borderRadius: 8, marginBottom: 8 },
});
