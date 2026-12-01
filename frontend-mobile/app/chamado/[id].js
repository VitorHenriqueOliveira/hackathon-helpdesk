import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { alterarStatus, buscarChamado } from '../../src/api';
import { STATUS } from '../../src/status';

// Tela de detalhes (rota "/chamado/:id")
export default function DetalhesChamado() {
  const { id } = useLocalSearchParams(); // id que veio da lista
  const [chamado, setChamado] = useState(null);
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    buscarChamado(id)
      .then(setChamado)
      .catch(() => setErro('Chamado não encontrado ou API fora do ar.'));
  }, [id]);

  async function trocarStatus(novoStatus) {
    setSalvando(true);
    setMensagem('');
    try {
      const atualizado = await alterarStatus(chamado, novoStatus);
      setChamado(atualizado); // a tela mostra o que a API salvou
      setMensagem('Status atualizado para ' + STATUS[novoStatus].rotulo);
    } catch {
      setMensagem('Não foi possível alterar o status.');
    } finally {
      setSalvando(false);
    }
  }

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

      <Text style={styles.secao}>Alterar status</Text>
      {Object.entries(STATUS).map(([codigo, info]) => {
        const atual = chamado.status === codigo;
        return (
          <Pressable
            key={codigo}
            disabled={atual || salvando}
            onPress={() => trocarStatus(codigo)}
            style={[styles.botao, { borderColor: info.cor }, atual && { backgroundColor: info.cor }]}
          >
            <Text style={[styles.textoBotao, { color: atual ? '#fff' : info.cor }]}>
              {atual ? '✓ ' : ''}{info.rotulo}
            </Text>
          </Pressable>
        );
      })}
      {salvando && <ActivityIndicator color="#0f9d8a" style={{ marginTop: 8 }} />}
      {!!mensagem && <Text style={styles.mensagem}>{mensagem}</Text>}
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
  secao: { marginTop: 24, marginBottom: 8, fontSize: 16, fontWeight: '800', color: '#1d2433' },
  botao: { borderWidth: 2, borderRadius: 10, padding: 14, marginBottom: 10, alignItems: 'center', backgroundColor: '#fff' },
  textoBotao: { fontWeight: '700', fontSize: 16 },
  mensagem: { textAlign: 'center', color: '#0b6b5c', marginTop: 6, fontWeight: '600' },
  erro: { margin: 16, backgroundColor: '#fdecea', color: '#c0392b', padding: 12, borderRadius: 8 },
});
