import { ArrowDown02Icon, ArrowUp02Icon, CheckmarkCircle02Icon, EqualSignIcon } from 'hugeicons-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

interface StepGoalProps {
    goal: string;
    setGoal: (goal: string) => void;
    onNext: () => void;
}

export default function StepGoal({ goal, setGoal, onNext }: StepGoalProps) {
    const options = [
        { label: 'Lose Weight', value: 'lose', icon: ArrowDown02Icon },
        { label: 'Maintain Weight', value: 'maintain', icon: EqualSignIcon },
        { label: 'Gain Weight', value: 'gain', icon: ArrowUp02Icon },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.optionsContainer}>
                {options.map((option) => {
                    const isSelected = goal === option.value;
                    const Icon = option.icon;
                    return (
                        <TouchableOpacity
                            key={option.value}
                            style={[
                                styles.optionCard,
                                isSelected && styles.optionCardSelected
                            ]}
                            onPress={() => setGoal(option.value)}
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
                            <Text style={[
                                styles.optionLabel,
                                isSelected && styles.optionLabelSelected
                            ]}>
                                {option.label}
                            </Text>

                            {isSelected && (
                                <View style={styles.checkIcon}>
                                    <CheckmarkCircle02Icon size={24} color={Colors.primary} variant="stroke" />
                                </View>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>

            <TouchableOpacity
                style={[styles.nextButton, !goal && styles.nextButtonDisabled]}
                onPress={onNext}
                disabled={!goal}
            >
                <Text style={styles.nextButtonText}>Continue</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        paddingBottom: 20,
    },
    optionsContainer: {
        gap: 16,
        marginTop: 20,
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
    optionLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
        flex: 1,
    },
    optionLabelSelected: {
        color: Colors.primary,
    },
    checkIcon: {
        marginLeft: 10,
    },
    nextButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 20,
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
