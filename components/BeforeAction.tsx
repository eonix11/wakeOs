import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import InputModal from './InputModal';

interface BeforeActionProps {
    onPress: () => void;
    note?: string;
    setNote?: (n: string) => void;
}

export function BeforeAction({ onPress, note, setNote }: BeforeActionProps) {
    const [modalVisible, setModalVisible] = useState(false);
    return (
        <View style={styles.top}>
            <InputModal
                modalVisible={modalVisible}
                setModalVisible={setModalVisible}
                note={note}
                setNote={setNote}
                onPress={onPress}
            />
            <TouchableOpacity style={styles.container} onPress={() => {
                setModalVisible(true)
            }}>
                <View style={styles.circle}>
                    <View style={styles.dot} />
                </View>
                <Text style={styles.label}>Before I act</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        padding: 10,
    },
    circle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 2,
        borderColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#fff',
    },
    label: {
        color: '#ccc',
        fontSize: 12,
        fontWeight: '500',
    },
    top: {
        display: 'flex',
        flexDirection: 'column'
    }
});
