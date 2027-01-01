import { StatusBar } from 'expo-status-bar';
import * as Speech from 'expo-speech';
import { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type ModuleId = 'words' | 'math' | 'alphabet' | 'numbers';

const WORDS = [
  'cat', 'dog', 'sun', 'moon', 'tree', 'bird', 'fish', 'apple',
  'happy', 'green', 'house', 'water', 'friend', 'family', 'school',
];

const ALPHABET = [
  ['A', 'Apple', 'Apple'], ['B', 'Ball', 'Ball'], ['C', 'Cat', 'Cat'],
  ['D', 'Dog', 'Dog'], ['E', 'Elephant', 'Elephant'], ['F', 'Fish', 'Fish'],
  ['G', 'Giraffe', 'Giraffe'], ['H', 'House', 'House'], ['I', 'Ice cream', 'Ice cream'],
  ['J', 'Juice', 'Juice'], ['K', 'Kite', 'Kite'], ['L', 'Lion', 'Lion'],
];

const modules: { id: ModuleId; icon: string; title: string; color: string }[] = [
  { id: 'words', icon: 'ABC', title: 'Words', color: '#6366F1' },
  { id: 'math', icon: '+', title: 'Math', color: '#EC4899' },
  { id: 'alphabet', icon: 'Aa', title: 'Alphabet', color: '#F59E0B' },
  { id: 'numbers', icon: '#', title: 'Numbers', color: '#10B981' },
];

function speak(text: string) {
  Speech.stop();
  Speech.speak(text, { language: 'en-US', rate: 0.75, pitch: 1.05 });
}

function makeWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function makeProblem() {
  const operation = Math.random() > 0.5 ? '+' : '-';
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const num1 = operation === '-' ? Math.max(a, b) : a;
  const num2 = operation === '-' ? Math.min(a, b) : b;
  return { prompt: `${num1} ${operation} ${num2}`, answer: operation === '+' ? num1 + num2 : num1 - num2 };
}

export default function App() {
  const [module, setModule] = useState<ModuleId | null>(null);
  const [word, setWord] = useState(makeWord);
  const [problem, setProblem] = useState(makeProblem);
  const [showAnswer, setShowAnswer] = useState(false);
  const [letterIndex, setLetterIndex] = useState(0);

  const numbers = useMemo(() => Array.from({ length: 21 }, (_, index) => String(index)), []);
  const letter = ALPHABET[letterIndex];

  const openModule = (next: ModuleId) => {
    Speech.stop();
    setModule(next);
  };

  if (!module) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.home}>
          <View style={styles.brand}>
            <View style={styles.avatar}><Text style={styles.avatarText}>P</Text></View>
            <View>
              <Text style={styles.kicker}>LEARNING WITH</Text>
              <Text style={styles.title}>Mr. Pintu Pant</Text>
            </View>
          </View>
          <Text style={styles.sectionTitle}>Choose a lesson</Text>
          <View style={styles.grid}>
            {modules.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => openModule(item.id)}
                style={({ pressed }) => [
                  styles.card,
                  { backgroundColor: item.color, opacity: pressed ? 0.75 : 1 },
                ]}
              >
                <Text style={styles.cardIcon}>{item.icon}</Text>
                <Text style={styles.cardTitle}>{item.title}</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Pressable onPress={() => setModule(null)} style={styles.backButton}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text style={styles.headerTitle}>{modules.find((item) => item.id === module)?.title}</Text>
        <View style={styles.headerSpacer} />
      </View>

      {module === 'words' && (
        <View style={styles.lesson}>
          <Text style={styles.promptLabel}>Read the word</Text>
          <Pressable onPress={() => speak(word)} style={styles.bigCard}>
            <Text style={styles.bigText}>{word}</Text>
            <Text style={styles.speakHint}>Tap to hear</Text>
          </Pressable>
          <Pressable
            onPress={() => setWord(makeWord())}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text style={styles.primaryText}>New word</Text>
          </Pressable>
        </View>
      )}

      {module === 'math' && (
        <View style={styles.lesson}>
          <Text style={styles.promptLabel}>Solve it</Text>
          <View style={styles.bigCard}>
            <Text style={styles.bigText}>{problem.prompt}</Text>
            {showAnswer && <Text style={styles.answerText}>= {problem.answer}</Text>}
          </View>
          <Pressable
            onPress={() => setShowAnswer((value) => !value)}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text style={styles.primaryText}>{showAnswer ? 'Hide answer' : 'Show answer'}</Text>
          </Pressable>
          <Pressable
            onPress={() => { setProblem(makeProblem()); setShowAnswer(false); }}
            style={styles.secondaryButton}
          >
            <Text style={styles.secondaryText}>New problem</Text>
          </Pressable>
        </View>
      )}

      {module === 'alphabet' && (
        <View style={styles.lesson}>
          <Text style={styles.promptLabel}>Letter and word</Text>
          <Pressable onPress={() => speak(`${letter[0]}, ${letter[1]}`)} style={styles.bigCard}>
            <Text style={styles.letterText}>{letter[0]}</Text>
            <Text style={styles.wordText}>{letter[1]}</Text>
            <Text style={styles.speakHint}>Tap to hear</Text>
          </Pressable>
          <View style={styles.navRow}>
            <Pressable
              onPress={() => setLetterIndex((letterIndex - 1 + ALPHABET.length) % ALPHABET.length)}
              style={styles.navButton}
            >
              <Text style={styles.navText}>Previous</Text>
            </Pressable>
            <Pressable
              onPress={() => setLetterIndex((letterIndex + 1) % ALPHABET.length)}
              style={styles.navButton}
            >
              <Text style={styles.navText}>Next</Text>
            </Pressable>
          </View>
        </View>
      )}

      {module === 'numbers' && (
        <ScrollView contentContainerStyle={styles.numbersGrid}>
          {numbers.map((number) => (
            <Pressable
              key={number}
              onPress={() => speak(number)}
              style={({ pressed }) => [styles.numberCard, pressed && styles.pressed]}
            >
              <Text style={styles.numberText}>{number}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8FAFC' },
  home: { padding: 20, paddingTop: 28 },
  brand: { flexDirection: 'row', alignItems: 'center', marginBottom: 32 },
  avatar: { width: 62, height: 62, borderRadius: 31, backgroundColor: '#6366F1', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '900' },
  kicker: { color: '#64748B', fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#0F172A', fontSize: 26, fontWeight: '900', marginTop: 2 },
  sectionTitle: { color: '#334155', fontSize: 20, fontWeight: '800', marginBottom: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  card: { width: '47%', aspectRatio: 1, borderRadius: 24, alignItems: 'center', justifyContent: 'center', elevation: 4, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  cardIcon: { color: '#fff', fontSize: 38, fontWeight: '900' },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginTop: 8 },
  header: { height: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  backButton: { minWidth: 64, paddingVertical: 8 },
  backText: { color: '#6366F1', fontSize: 16, fontWeight: '800' },
  headerTitle: { color: '#0F172A', fontSize: 20, fontWeight: '900' },
  headerSpacer: { width: 64 },
  lesson: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  promptLabel: { color: '#64748B', fontSize: 16, fontWeight: '800', marginBottom: 14 },
  bigCard: { width: '100%', minHeight: 220, borderRadius: 28, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, marginBottom: 20 },
  bigText: { color: '#0F172A', fontSize: 58, fontWeight: '900' },
  speakHint: { color: '#64748B', fontSize: 14, marginTop: 10 },
  answerText: { color: '#EC4899', fontSize: 42, fontWeight: '900', marginTop: 8 },
  primaryButton: { width: '100%', backgroundColor: '#6366F1', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  primaryText: { color: '#fff', fontSize: 18, fontWeight: '900' },
  secondaryButton: { width: '100%', paddingVertical: 14, borderRadius: 16, alignItems: 'center', marginTop: 10 },
  secondaryText: { color: '#6366F1', fontSize: 16, fontWeight: '900' },
  pressed: { opacity: 0.72 },
  letterText: { color: '#F59E0B', fontSize: 90, fontWeight: '900', lineHeight: 96 },
  wordText: { color: '#0F172A', fontSize: 28, fontWeight: '900' },
  navRow: { flexDirection: 'row', width: '100%', gap: 12 },
  navButton: { flex: 1, backgroundColor: '#E2E8F0', paddingVertical: 15, borderRadius: 14, alignItems: 'center' },
  navText: { color: '#334155', fontSize: 16, fontWeight: '800' },
  numbersGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, padding: 16, paddingBottom: 40 },
  numberCard: { width: '22%', aspectRatio: 1, backgroundColor: '#fff', borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#D1FAE5' },
  numberText: { color: '#059669', fontSize: 28, fontWeight: '900' },
});
