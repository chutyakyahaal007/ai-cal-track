import { Colors } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface MacroCardProps {
    title: string;
    consumed: number;
    target: number;
    color: string;
    unit?: string;
}

export default function MacroCard({
    title,
    consumed,
    target,
    color,
    unit = 'g'
}: MacroCardProps) {
    const progress = Math.min(Math.max(consumed / target, 0), 1);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.value}>
                {consumed} <Text style={styles.target}>/ {target}{unit}</Text>
            </Text>

            <View style={styles.progressBarBg}>
                <View
                    style={[
                        styles.progressBarFill,
                        { width: `${progress * 100}%`, backgroundColor: color }
                    ]}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        padding: 12,
        borderRadius: 12,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    title: {
        fontSize: 12,
        color: Colors.textSecondary,
        fontWeight: '600',
        marginBottom: 4,
    },
    value: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 8,
    },
    target: {
        fontSize: 12,
        color: Colors.textSecondary,
        fontWeight: 'normal',
    },
    progressBarBg: {
        height: 6,
        backgroundColor: Colors.border,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    },
});
