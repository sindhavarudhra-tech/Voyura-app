import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import QRCode from 'react-native-qrcode-svg';
import { FileText, QrCode, Plus, X, WifiOff } from 'lucide-react-native';
import { useVoyura, VaultDoc } from '../context/VoyuraContext';
import { COLORS, HARD_SHADOW } from '../theme/colors';

export default function VaultScreen() {
  const { mode, vaultDocs, addVaultDoc } = useVoyura();
  const theme = COLORS[mode];
  const [selectedQR, setSelectedQR] = useState<VaultDoc | null>(null);

  const pickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: ['application/pdf', 'image/*'],
      copyToCacheDirectory: true,
    });
    if (!result.canceled && result.assets?.[0]) {
      const asset = result.assets[0];
      addVaultDoc({
        title: asset.name,
        type: 'PDF',
        meta: 'Saved offline on device',
        uri: asset.uri,
      });
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.kicker, { color: theme.coral }]}>VAULT</Text>
            <Text style={[styles.heading, { color: theme.text }]}>Passes & Docs</Text>
          </View>
          <View style={[styles.offlinePill, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
            <WifiOff color={theme.turquoise} size={13} />
            <Text style={[styles.offlineText, { color: theme.text }]}>Offline</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={pickDocument}
          style={[styles.uploadBtn, { backgroundColor: theme.turquoise, borderColor: theme.border }]}
        >
          <Plus color="#162235" size={18} />
          <Text style={styles.uploadBtnText}>Add PDF or Ticket</Text>
        </TouchableOpacity>

        {vaultDocs.map((doc) => (
          <TouchableOpacity
            key={doc.id}
            onPress={() => doc.qrValue && setSelectedQR(doc)}
            style={[styles.docCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <View style={[styles.iconWrap, { backgroundColor: doc.type === 'QR Pass' ? theme.coral : theme.surfaceAlt }]}>
              {doc.type === 'QR Pass' ? (
                <QrCode color="#162235" size={22} />
              ) : (
                <FileText color={theme.text} size={22} />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.docTitle, { color: theme.text }]}>{doc.title}</Text>
              <Text style={[styles.docMeta, { color: theme.textMuted }]}>{doc.meta}</Text>
            </View>
            {doc.qrValue && (
              <Text style={[styles.qrAction, { color: theme.coral }]}>Show QR</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal visible={!!selectedQR} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={[styles.qrModal, { backgroundColor: '#FFFFFF', borderColor: theme.border }]}>
            <TouchableOpacity onPress={() => setSelectedQR(null)} style={styles.closeBtn}>
              <X color="#162235" size={22} />
            </TouchableOpacity>
            <Text style={styles.qrTitle}>{selectedQR?.title}</Text>
            <Text style={styles.qrSub}>{selectedQR?.meta}</Text>
            <View style={styles.qrBox}>
              {selectedQR?.qrValue && <QRCode value={selectedQR.qrValue} size={190} />}
            </View>
            <Text style={styles.qrCodeText}>{selectedQR?.qrValue}</Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  heading: { fontSize: 30, fontWeight: '800', marginTop: 4 },
  offlinePill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, borderWidth: 1.5 },
  offlineText: { fontSize: 11, fontWeight: '800' },
  uploadBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, marginBottom: 20, ...HARD_SHADOW },
  uploadBtnText: { color: '#162235', fontWeight: '800', fontSize: 14 },
  docCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 16, borderWidth: 1.5, marginBottom: 12, ...HARD_SHADOW },
  iconWrap: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  docTitle: { fontSize: 15, fontWeight: '800' },
  docMeta: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  qrAction: { fontSize: 12, fontWeight: '800' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  qrModal: { width: '100%', borderRadius: 24, borderWidth: 2, padding: 24, alignItems: 'center', ...HARD_SHADOW },
  closeBtn: { alignSelf: 'flex-end' },
  qrTitle: { fontSize: 20, fontWeight: '800', color: '#162235', textAlign: 'center', marginTop: 6 },
  qrSub: { fontSize: 12, fontWeight: '600', color: '#64748B', marginTop: 4, marginBottom: 20 },
  qrBox: { padding: 16, backgroundColor: '#FFFFFF', borderRadius: 16 },
  qrCodeText: { marginTop: 14, fontSize: 11, fontWeight: '700', color: '#475569', letterSpacing: 1 },
});
