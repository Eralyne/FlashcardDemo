import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function FlashCard({ item, deleteFlashCard }: { item: { id: number, front: string, back: string }, deleteFlashCard: (id: number) => void }) {
    const [isFront, setIsFront] = useState(false);

    return (
        <TouchableOpacity onPress={() => setIsFront(!isFront)} style={styles.flashCard}>
            <Text>{isFront ? item.front : item.back}</Text>
            <Text style={styles.flashCardIdText}>{item.id}</Text>
            <TouchableOpacity onPress={() => deleteFlashCard(item.id)}>
                <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    )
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
        borderRadius: 10,
        padding: 20,
        backgroundColor: 'white',
    },
    flashCardIdText: {
        paddingTop: 20,
        fontSize: 12,
        color: 'gray',
    },
    deleteButtonText: {
        color: 'red',
        fontSize: 12,
        fontWeight: 'bold',
        paddingTop: 20,
    }
})