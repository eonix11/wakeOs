import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type AttentionState = 'INNER' | 'OUTER' | 'CENTER';

export type Trigger = 'before_action' | 'after_event' | 'manual';

interface WakeHomeProps {
    onStateSelect: (state: AttentionState, trigger?: Trigger, note?: string) => void;
    lastState?: AttentionState;
    lastWakeUpTime?: string;
    wakeUpsToday: number;
}

export function WakeHome({ onStateSelect, lastState, lastWakeUpTime, wakeUpsToday }: WakeHomeProps) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>WAKEOS</Text>
                <Text style={styles.subtitle}>Where is your attention?</Text>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={() => onStateSelect('INNER', 'manual')}>
                    <Text style={styles.buttonText}>🧠 INNER</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={() => onStateSelect('OUTER', 'manual')}>
                    <Text style={styles.buttonText}>👀 OUTER</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, styles.centerButton]} onPress={() => onStateSelect('CENTER', 'manual')}>
                    <Text style={styles.buttonText}>🧭 CENTER</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    Last: {lastState ? lastState : 'NONE'} {lastWakeUpTime ? `(${lastWakeUpTime})` : ''}
                </Text>
                <Text style={styles.footerText}>Today: {wakeUpsToday} wake-ups</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#000',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#333',
        alignItems: 'center',
        margin: 16,
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
        letterSpacing: 2,
    },
    subtitle: {
        color: '#888',
        fontSize: 14,
        marginTop: 4,
    },
    buttonContainer: {
        width: '100%',
        gap: 12,
        marginBottom: 24,
    },
    button: {
        backgroundColor: '#1a1a1a',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
    },
    centerButton: {
        backgroundColor: '#2a2a2a',
        borderColor: '#555',
    },
    buttonText: {
        color: '#eee',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },
    footer: {
        width: '100%',
        borderTopWidth: 1,
        borderTopColor: '#333',
        paddingTop: 16,
    },
    footerText: {
        color: '#888',
        fontSize: 14,
        marginBottom: 4,
    },
});
