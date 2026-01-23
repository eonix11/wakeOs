import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AttentionState } from './WakeHome';

export interface TimelineEvent {
    user_id: string;
    timestamp: string;
    state: AttentionState;
    trigger?: string;
    note?: string
}

interface TimelineProps {
    events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
    console.log(events, "EVENTS")
    return (
        <View style={styles.container}>
            <Text style={styles.header}>The Movie of Your Day</Text>
            <ScrollView style={styles.scroll}>
                {events.map((event) => (
                    <View key={event.user_id} style={styles.row}>
                        <Text style={styles.time}>
                            {new Date(event.timestamp).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit"
                            })}
                        </Text>
                        <Text style={styles.state}>
                            {event.state === 'INNER' ? '🧠 INNER' :
                                event.state === 'OUTER' ? '👀 OUTER' : '🧭 CENTER'}
                        </Text>
                        <Text style={styles.text} numberOfLines={1}>{event.trigger || '---'}</Text>
                        <Text style={styles.text} numberOfLines={1}>{event.note || '---'}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    header: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
        opacity: 0.9,
    },
    scroll: {
        maxHeight: 300,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    time: {
        color: '#666',
        width: 70,
        padding: 2,
        fontSize: 14,
        fontVariant: ['tabular-nums'],
    },
    state: {
        color: '#ccc',
        width: 90,
        fontSize: 14,
        fontWeight: '500',
    },
    text: {
        color: '#888',
        flex: 1,
        fontSize: 14,
    },
});
