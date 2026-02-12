import { ArrowLeft02Icon } from 'hugeicons-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';

interface OnboardingLayoutProps {
    children: React.ReactNode;
    title: string;
    subtitle?: string;
    currentStep: number;
    totalSteps: number;
    onBack?: () => void;
}

export default function OnboardingLayout({
    children,
    title,
    subtitle,
    currentStep,
    totalSteps,
    onBack
}: OnboardingLayoutProps) {
    const progress = (currentStep + 1) / totalSteps;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.topBar}>
                    {onBack ? (
                        <TouchableOpacity onPress={onBack} style={styles.backButton}>
                            <ArrowLeft02Icon size={24} color={Colors.text} />
                        </TouchableOpacity>
                    ) : (
                        <View style={{ width: 24 }} />
                    )}

                    <View style={styles.progressContainer}>
                        <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
                        <View style={styles.progressBackground} />
                    </View>

                    <View style={{ width: 24 }} />
                </View>

                <Text style={styles.title}>{title}</Text>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>

            <View style={styles.content}>
                {children}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingHorizontal: 24,
        paddingTop: 10,
        paddingBottom: 20,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    backButton: {
        padding: 8,
        marginLeft: -8,
    },
    progressContainer: {
        flex: 1,
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        marginHorizontal: 20,
        overflow: 'hidden',
        position: 'relative',
    },
    progressBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#E0E0E0',
        zIndex: -1,
    },
    progressBar: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 4,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
    },
});
