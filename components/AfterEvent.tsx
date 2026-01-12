import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface AfterEventProps {
    onPress: () => void;
}

export function AfterEvent({ onPress }: AfterEventProps) {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <View style={styles.circle}>
                <View style={styles.innerCircle} />
            </View>
            <Text style={styles.label}>Something happened</Text>
        </TouchableOpacity>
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
