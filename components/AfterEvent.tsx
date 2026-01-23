import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import InputModal from './InputModal';

interface AfterEventProps {
    onPress: () => void;
    note?: string;
    setNote?: (n: string) => void;
}

export function AfterEvent({ onPress, note, setNote }: AfterEventProps) {
    const [modalVisible, setModalVisible] = useState(false);
    return (
        <View>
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
                    <View style={styles.innerCircle} />
                </View>
                <Text style={styles.label}>Something happened</Text>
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
    innerCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#fff',
        opacity: 0.8,
    },
    label: {
        color: '#ccc',
        fontSize: 12,
        fontWeight: '500',
    },
});
