import FlashCard from '@/components/FlashCard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FlashCardType {
  id: number;
  front: string;
  back: string;
}

export default function HomeScreen() {
  const [questionText, onChangeQuestionText] = useState('');
  const [answerText, onChangeAnswerText] = useState('');
  const [flashCards, setFlashCards] = useState<FlashCardType[]>([]);

  useEffect(() => {
    AsyncStorage.getItem('flashCards').then(value => {
      if (value) {
        setFlashCards(JSON.parse(value));
      }
    });
  }, []);

  const addFlashCard = async () => {
    if (questionText === '' || answerText === '') {
      Alert.alert('Please enter a question and answer');
      return;
    }

    const newFlashCards = [...flashCards, { id: flashCards.length + 1, front: questionText, back: answerText }];

    setFlashCards(newFlashCards);
    onChangeQuestionText('');
    onChangeAnswerText('');
    await AsyncStorage.setItem('flashCards', JSON.stringify(newFlashCards));
  }

  const deleteFlashCard = async (id: number) => {
    const newFlashCards = flashCards.filter(card => card.id !== id);
    setFlashCards(newFlashCards);
    await AsyncStorage.setItem('flashCards', JSON.stringify(newFlashCards));
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>

      <TextInput
        style={styles.input}
        onChangeText={onChangeQuestionText}
        value={questionText}
        placeholder="Question"
      />

      <TextInput
        style={styles.input}
        onChangeText={onChangeAnswerText}
        value={answerText}
        placeholder="Answer"
      />

      <TouchableOpacity onPress={addFlashCard} style={styles.button}>
        <Text style={styles.buttonText}>Add Flash Card</Text>
      </TouchableOpacity>

      <FlatList
        data={flashCards}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <FlashCard item={item} deleteFlashCard={deleteFlashCard} />
        )}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flashCard: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 10,
    padding: 20,
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    textAlign: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  }
});
