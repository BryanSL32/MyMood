import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';

// List pilihan mood dengan emoji, label, dan warna unik
const MOOD_OPTIONS = [
  { id: 'happy', emoji: '😊', label: 'Happy', color: '#FFD93D' },
  { id: 'neutral', emoji: '😐', label: 'Neutral', color: '#6BCB77' },
  { id: 'sad', emoji: '😢', label: 'Sad', color: '#4D96FF' },
  { id: 'angry', emoji: '😠', label: 'Angry', color: '#FF6B6B' },
  { id: 'tired', emoji: '😴', label: 'Tired', color: '#9D4EDD' },
];

// Pesan khusus berdasarkan mood yang dipilih (Conditional Rendering)
const MOOD_MESSAGES = {
  happy: 'Luar biasa! Pertahankan energi positifmu hari ini! ✨',
  neutral: 'Hari yang tenang dan seimbang. Istirahatlah sejenak jika perlu. 🌿',
  sad: 'Tidak apa-apa merasa sedih. Besok pasti akan lebih baik! 💙',
  angry: 'Tarik napas dalam-dalam. Tenangkan pikiranmu sejenak. 🧘‍♂️',
  tired: 'Kamu sudah bekerja keras. Waktunya istirahat yang cukup! 🌙',
};

export default function App() {
  // ----------------------------------------------------
  // 1. STATE MANAGEMENT (Minimal 3 state beragam tipe)
  // ----------------------------------------------------
  const [selectedMood, setSelectedMood] = useState(null); // Object / String
  const [noteText, setNoteText] = useState(''); // String
  const [entryCount, setEntryCount] = useState(0); // Number
  const [history, setHistory] = useState([]); // Array
  const [isDarkMode, setIsDarkMode] = useState(false); // Boolean

  // ----------------------------------------------------
  // 2. EVENT HANDLERS (Terpisah, bukan inline)
  // ----------------------------------------------------
  
  // Handler 1: Menyimpan entri mood baru
  const handleSubmitMood = () => {
    if (!selectedMood) return;

    const newEntry = {
      id: Date.now().toString(),
      mood: selectedMood,
      note: noteText.trim(),
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setHistory([newEntry, ...history]);
    setEntryCount((prevCount) => prevCount + 1);

    // Reset form input setelah submit
    setSelectedMood(null);
    setNoteText('');
  };

  // Handler 2: Reset seluruh data ke awal
  const handleResetAll = () => {
    setSelectedMood(null);
    setNoteText('');
    setEntryCount(0);
    setHistory([]);
  };

  // Handler 3: Toggle mode gelap / terang
  const handleToggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  // Dynamic Theme Colors
  const theme = {
    bg: isDarkMode ? '#121212' : '#F4F6F9',
    cardBg: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#2D3748',
    subText: isDarkMode ? '#A0AEC0' : '#718096',
    border: isDarkMode ? '#2D3748' : '#E2E8F0',
    primary: '#4C6EF5',
    accent: isDarkMode ? '#BB86FC' : '#4C6EF5',
  };

  // Render item riwayat mood untuk FlatList
  const renderHistoryItem = ({ item }) => (
    <View style={[styles.historyCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
      <View style={[styles.historyEmojiBg, { backgroundColor: item.mood.color + '33' }]}>
        <Text style={styles.historyEmoji}>{item.mood.emoji}</Text>
      </View>
      <View style={styles.historyContent}>
        <View style={styles.historyHeaderRow}>
          <Text style={[styles.historyMoodLabel, { color: theme.text }]}>{item.mood.label}</Text>
          <Text style={[styles.historyDate, { color: theme.subText }]}>{item.date}</Text>
        </View>
        <Text style={[styles.historyNote, { color: item.note ? theme.text : theme.subText }]}>
          {item.note || '(Tidak ada catatan)'}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: theme.text }]}>MyMood 🎭</Text>
            <Text style={[styles.subtitle, { color: theme.subText }]}>Track your daily emotions</Text>
          </View>

          {/* Bonus: Dark Mode Toggle */}
          <TouchableOpacity
            style={[styles.themeBtn, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
            onPress={handleToggleTheme}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 18 }}>{isDarkMode ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        </View>

        {/* COUNTER & BADGE */}
        <View style={[styles.counterCard, { backgroundColor: theme.accent }]}>
          <Text style={styles.counterTitle}>Total Jurnal Terisi</Text>
          <Text style={styles.counterValue}>{entryCount} Hari</Text>
        </View>

        {/* SECTION: PEMILIHAN MOOD */}
        <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Bagaimana perasaanmu hari ini?</Text>
          <View style={styles.moodGrid}>
            {MOOD_OPTIONS.map((item) => {
              const isSelected = selectedMood?.id === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.moodBtn,
                    {
                      backgroundColor: isSelected ? item.color : isDarkMode ? '#2A2A2A' : '#F7FAFC',
                      borderColor: isSelected ? item.color : theme.border,
                      transform: [{ scale: isSelected ? 1.08 : 1 }],
                    },
                  ]}
                  onPress={() => setSelectedMood(item)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.moodEmoji}>{item.emoji}</Text>
                  <Text
                    style={[
                      styles.moodLabel,
                      { color: isSelected ? '#000000' : theme.text, fontWeight: isSelected ? '700' : '500' },
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Conditional Rendering 1: Pesan Mood (Ternary / Double Logical AND) */}
          {selectedMood && (
            <View style={[styles.messageBox, { backgroundColor: selectedMood.color + '22', borderColor: selectedMood.color }]}>
              <Text style={[styles.messageText, { color: theme.text }]}>{MOOD_MESSAGES[selectedMood.id]}</Text>
            </View>
          )}

          {/* INPUT CATATAN */}
          <View style={styles.inputContainer}>
            <View style={styles.labelRow}>
              <Text style={[styles.inputLabel, { color: theme.subText }]}>Catatan Singkat</Text>
              <Text style={[styles.charCounter, { color: noteText.length === 100 ? '#FF6B6B' : theme.subText }]}>
                {100 - noteText.length} sisa
              </Text>
            </View>
            <TextInput
              style={[
                styles.textInput,
                { backgroundColor: isDarkMode ? '#2A2A2A' : '#F8FAFC', color: theme.text, borderColor: theme.border },
              ]}
              placeholder="Apa yang membuatmu merasa seperti ini?"
              placeholderTextColor={theme.subText}
              maxLength={100}
              value={noteText}
              onChangeText={setNoteText}
              multiline
            />
          </View>

          {/* ACTION BUTTONS */}
          <TouchableOpacity
            style={[styles.submitBtn, { backgroundColor: selectedMood ? theme.primary : '#A0AEC0' }]}
            onPress={handleSubmitMood}
            disabled={!selectedMood}
            activeOpacity={0.8}
          >
            <Text style={styles.submitBtnText}>Simpan Catatan</Text>
          </TouchableOpacity>

          {/* Conditional Rendering 2: Tombol Reset HANYA tampil jika entryCount > 0 */}
          {entryCount > 0 && (
            <TouchableOpacity style={styles.resetBtn} onPress={handleResetAll} activeOpacity={0.7}>
              <Text style={styles.resetBtnText}>🔄 Reset Semua Data</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* BONUS: STATISTIK MOOD */}
        {entryCount > 0 && (
          <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>📊 Statistik Mood</Text>
            {MOOD_OPTIONS.map((m) => {
              const count = history.filter((h) => h.mood.id === m.id).length;
              const percentage = Math.round((count / entryCount) * 100) || 0;
              return (
                <View key={m.id} style={styles.statRow}>
                  <Text style={styles.statEmoji}>{m.emoji}</Text>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressBar, { width: `${percentage}%`, backgroundColor: m.color }]} />
                  </View>
                  <Text style={[styles.statPercent, { color: theme.text }]}>{percentage}%</Text>
                </View>
              );
            })}
          </View>
        )}

        {/* BONUS: RIWAYAT MOOD (FlatList) */}
        {history.length > 0 && (
          <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>📜 Riwayat Mood</Text>
            <FlatList
              data={history}
              keyExtractor={(item) => item.id}
              renderItem={renderHistoryItem}
              scrollEnabled={false} // Agar menyatu dengan ScrollView utama
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ----------------------------------------------------
// 3. STYLESHEET (Statik & Terpisah)
// ----------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  themeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  counterCard: {
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#4C6EF5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  counterTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  counterValue: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 4,
  },
  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 16,
  },
  moodGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  moodBtn: {
    width: 60,
    height: 75,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  moodEmoji: {
    fontSize: 26,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 11,
  },
  messageBox: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  messageText: {
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
  },
  inputContainer: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  charCounter: {
    fontSize: 12,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    height: 80,
    textAlignVertical: 'top',
  },
  submitBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  resetBtn: {
    marginTop: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  resetBtnText: {
    color: '#FF6B6B',
    fontSize: 13,
    fontWeight: '600',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statEmoji: {
    fontSize: 20,
    width: 30,
  },
  progressTrack: {
    flex: 1,
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 5,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 5,
  },
  statPercent: {
    width: 40,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'right',
  },
  historyCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
    alignItems: 'center',
  },
  historyEmojiBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyEmoji: {
    fontSize: 22,
  },
  historyContent: {
    flex: 1,
  },
  historyHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  historyMoodLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  historyDate: {
    fontSize: 11,
  },
  historyNote: {
    fontSize: 13,
  },
});