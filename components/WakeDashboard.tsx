import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface WakeDashboardProps {
    wakeUpsToday: number;
}

export function WakeDashboard({ wakeUpsToday }: WakeDashboardProps) {
    // Mock data for visual completeness as per wireframe
    const sleepTime = "6h 12m";
    const awakeTime = "1h 48m";
    const longestAsleep = "52 minutes";
    const fastestRecovery = "9 seconds";

    return (
        <View style={styles.container}>
            <Text style={styles.header}>TODAY</Text>
            <Text style={styles.mainStat}>Wake-ups: {wakeUpsToday}</Text>

            {/* <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                    <Text style={styles.label}>Sleep time</Text>
                    <Text style={styles.value}>{sleepTime}</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.label}>Awake time</Text>
                    <Text style={styles.value}>{awakeTime}</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.label}>Longest asleep</Text>
                    <Text style={styles.value}>{longestAsleep}</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.label}>Fastest recovery</Text>
                    <Text style={styles.value}>{fastestRecovery}</Text>
                </View>
            </View> */}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        marginTop: 20,
    },
    header: {
        color: '#666',
        fontSize: 12,
        letterSpacing: 2,
        marginBottom: 8,
    },
    mainStat: {
        color: '#fff',
        fontSize: 32,
        fontWeight: '300',
        marginBottom: 24,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 20,
    },
    statBox: {
        width: '45%',
    },
    label: {
        color: '#666',
        fontSize: 12,
        marginBottom: 4,
    },
    value: {
        color: '#eee',
        fontSize: 16,
        fontWeight: '500',
    },
});
