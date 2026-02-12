import { RulerIcon, WeightScale01Icon } from 'hugeicons-react-native';
import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

interface StepMeasurementsProps {
    heightFeet: string;
    setHeightFeet: (val: string) => void;
    heightInches: string;
    setHeightInches: (val: string) => void;
    weight: string;
    setWeight: (val: string) => void;
    onFinish: () => void;
    isSaving: boolean;
}

export default function StepMeasurements({
    heightFeet, setHeightFeet,
    heightInches, setHeightInches,
    weight, setWeight,
    onFinish,
    isSaving
}: StepMeasurementsProps) {

    const isValid = heightFeet.length > 0 && weight.length > 0;

    return (
        <View style={styles.container}>
            <View style={styles.contentContainer}>
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <RulerIcon size={24} color={Colors.primary} />
                        <Text style={styles.sectionTitle}>Height</Text>
                    </View>
                    <View style={styles.inputsRow}>
                        <View style={[styles.inputGroup, { flex: 1 }]}>
                            <TextInput
                                style={styles.input}
                                value={heightFeet}
                                onChangeText={setHeightFeet}
                                placeholder="5"
                                keyboardType="number-pad"
                                maxLength={1}
                                placeholderTextColor={Colors.textPlaceholder}
                            />
                            <Text style={styles.unitLabel}>ft</Text>
                        </View>
                        <View style={[styles.inputGroup, { flex: 1 }]}>
                            <TextInput
                                style={styles.input}
                                value={heightInches}
                                onChangeText={setHeightInches}
                                placeholder="10"
                                keyboardType="number-pad"
                                maxLength={2}
                                placeholderTextColor={Colors.textPlaceholder}
                            />
                            <Text style={styles.unitLabel}>in</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <WeightScale01Icon size={24} color={Colors.primary} />
                        {/* Scale icon better? TrelloIcon is just a placeholder */}
                        <Text style={styles.sectionTitle}>Weight</Text>
                    </View>
                    <View style={styles.inputsRow}>
                        <View style={[styles.inputGroup, { flex: 1 }]}>
                            <TextInput
                                style={styles.input}
                                value={weight}
                                onChangeText={setWeight}
                                placeholder="70"
                                keyboardType="number-pad"
                                maxLength={3}
                                placeholderTextColor={Colors.textPlaceholder}
                            />
                            <Text style={styles.unitLabel}>kg</Text>
                        </View>
                    </View>
                </View>
            </View>

            <TouchableOpacity
                style={[styles.nextButton, (!isValid || isSaving) && styles.nextButtonDisabled]}
                onPress={onFinish}
                disabled={!isValid || isSaving}
            >
                <Text style={styles.nextButtonText}>
                    {isSaving ? "Saving..." : "Finish Setup"}
                </Text>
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
    contentContainer: {
        marginTop: 20,
        gap: 32,
    },
    section: {
        gap: 12,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
    },
    inputsRow: {
        flexDirection: 'row',
        gap: 16,
    },
    inputGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        paddingHorizontal: 16,
        paddingVertical: 4, // Inner text input has padding
        flex: 1,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    input: {
        flex: 1,
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.text,
        paddingVertical: 16,
        textAlign: 'center',
    },
    unitLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textSecondary,
        marginLeft: 8,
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
