import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function SleepMap() {
    return (
        <View style={styles.container}>
            <Text style={styles.header}>SLEEP MAP</Text>

            <View style={styles.mapContainer}>
                <View style={styles.row}>
                    <View style={[styles.indicator, { backgroundColor: '#ef4444' }]} />
                    <Text style={styles.timeRange}>08:00–10:00</Text>
                    <Text style={styles.description}>mostly INNER</Text>
                </View>

                <View style={styles.row}>
                    <View style={[styles.indicator, { backgroundColor: '#eab308' }]} />
                    <Text style={styles.timeRange}>10:00–14:00</Text>
                    <Text style={styles.description}>mixed</Text>
                </View>

                <View style={styles.row}>
                    <View style={[styles.indicator, { backgroundColor: '#22c55e' }]} />
                    <Text style={styles.timeRange}>18:00–21:00</Text>
                    <Text style={styles.description}>mostly CENTER</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    header: {
        color: '#666',
        fontSize: 12,
        letterSpacing: 2,
        marginBottom: 16,
    },
    mapContainer: {
        gap: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    indicator: {
        width: 12,
        height: 12,
        borderRadius: 2,
        marginRight: 12,
    },
    timeRange: {
        color: '#ccc',
        fontSize: 14,
        width: 100,
        fontVariant: ['tabular-nums'],
    },
    description: {
        color: '#888',
        fontSize: 14,
    },
});
