import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { buscarChamado } from '../../src/api';
import { STATUS } from '../../src/status';

// Tela de detalhes (rota "/chamado/:id")
export default function DetalhesChamado() {
  const { id } = useLocalSearchParams(); // id que veio da lista
  const [chamado, setChamado] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    buscarChamado(id)
      .then(setChamado)
      .catch(() => setErro('Chamado não encontrado ou API fora do ar.'));
  }, [id]);

  if (erro) return <Text style={styles.erro}>{erro}</Text>;
  if (!chamado) return <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#0f9d8a" />;

  const s = STATUS[chamado.status] ?? STATUS.ABERTO;

  return (
    <ScrollView contentContainerStyle={styles.tela}>
      <View style={styles.card}>
        <Text style={styles.numero}>Chamado #{chamado.id}</Text>
        <Text style={styles.titulo}>{chamado.titulo}</Text>
        <Text style={[styles.selo, { color: s.cor, backgroundColor: s.fundo }]}>{s.rotulo}</Text>

        <Text style={styles.rotulo}>Solicitante</Text>
        <Text style={styles.texto}>{chamado.solicitante}</Text>

        <Text style={styles.rotulo}>Descrição</Text>
        <Text style={styles.texto}>{chamado.descricao}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, elevation: 2 },
  numero: { color: '#667085', fontWeight: '700' },
  titulo: { fontSize: 22, fontWeight: '800', color: '#1d2433', marginVertical: 8 },
  selo: { alignSelf: 'flex-start', fontWeight: '700', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, overflow: 'hidden' },
  rotulo: { marginTop: 18, fontSize: 12, fontWeight: '700', color: '#667085', textTransform: 'uppercase' },
  texto: { fontSize: 16, color: '#1d2433', marginTop: 4, lineHeight: 22 },
  erro: { margin: 16, backgroundColor: '#fdecea', color: '#c0392b', padding: 12, borderRadius: 8 },
});
