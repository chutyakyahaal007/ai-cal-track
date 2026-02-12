import { CheckmarkCircle02Icon, Dumbbell01Icon, FireIcon, FlashIcon } from 'hugeicons-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

interface StepWorkoutProps {
    workoutFrequency: string;
    setWorkoutFrequency: (freq: string) => void;
    onNext: () => void;
}

export default function StepWorkout({ workoutFrequency, setWorkoutFrequency, onNext }: StepWorkoutProps) {
    const options = [
        { label: 'Little to no exercise', value: '0-1', icon: Dumbbell01Icon, subLabel: 'Sedentary' },
        { label: '2-3 days per week', value: '2-3', icon: FlashIcon, subLabel: 'Lightly Active' },
        { label: '4-5 days per week', value: '4-5', icon: FireIcon, subLabel: 'Moderately Active' },
        { label: '6+ days per week', value: '6+', icon: FireIcon, subLabel: 'Very Active' },
    ];

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.optionsContainer}>
                    {options.map((option) => {
                        const isSelected = workoutFrequency === option.value;
                        const Icon = option.icon;
                        return (
                            <TouchableOpacity
                                key={option.value}
                                style={[
                                    styles.optionCard,
                                    isSelected && styles.optionCardSelected
                                ]}
                                onPress={() => setWorkoutFrequency(option.value)}
                            >
                                <View style={[
                                    styles.iconContainer,
                                    isSelected && styles.iconContainerSelected
                                ]}>
                                    <Icon
                                        size={32}
                                        color={isSelected ? Colors.white : Colors.text}
                                        variant="stroke"
                                    />
                                </View>
                                <View style={styles.textContainer}>
                                    <Text style={[
                                        styles.optionLabel,
                                        isSelected && styles.optionLabelSelected
                                    ]}>
                                        {option.label}
                                    </Text>
                                    <Text style={styles.subLabel}>
                                        {option.subLabel}
                                    </Text>
                                </View>

                                {isSelected && (
                                    <View style={styles.checkIcon}>
                                        <CheckmarkCircle02Icon size={24} color={Colors.primary} variant="stroke" />
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>

            <TouchableOpacity
                style={[styles.nextButton, !workoutFrequency && styles.nextButtonDisabled]}
                onPress={onNext}
                disabled={!workoutFrequency}
            >
                <Text style={styles.nextButtonText}>Continue</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // justifyContent: 'space-between', // Removed as ScrollView takes space
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingVertical: 10,
        paddingBottom: 20,
    },
    optionsContainer: {
        gap: 16,
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: Colors.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    optionCardSelected: {
        borderColor: Colors.primary,
        backgroundColor: '#F0F9F4',
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    iconContainerSelected: {
        backgroundColor: Colors.primary,
    },
    textContainer: {
        flex: 1,
    },
    optionLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 4,
    },
    optionLabelSelected: {
        color: Colors.primary,
    },
    subLabel: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    checkIcon: {
        marginLeft: 10,
    },
    nextButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 20, // Add margin bottom since it's at the bottom of container
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    nextButtonDisabled: {
        backgroundColor: '#A0A0A0',
        shadowOpacity: 0,
        elevation: 0,
    },
    nextButtonText: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
});
