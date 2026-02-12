import { Calendar01Icon } from 'hugeicons-react-native';
import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

interface StepBirthdateProps {
    date: string;
    setDate: (d: string) => void;
    month: string;
    setMonth: (m: string) => void;
    year: string;
    setYear: (y: string) => void;
    onNext: () => void;
}

export default function StepBirthdate({ date, setDate, month, setMonth, year, setYear, onNext }: StepBirthdateProps) {

    // Basic validation logic can be added here
    const isValid = date.length > 0 && month.length > 0 && year.length === 4;

    return (
        <View style={styles.container}>
            <View style={styles.contentContainer}>
                <View style={styles.iconWrapper}>
                    <Calendar01Icon size={48} color={Colors.primary} />
                </View>

                <View style={styles.inputsRow}>
                    <View style={[styles.inputGroup, { flex: 1 }]}>
                        <Text style={styles.label}>DD</Text>
                        <TextInput
                            style={styles.input}
                            value={date}
                            onChangeText={setDate}
                            placeholder="01"
                            keyboardType="number-pad"
                            maxLength={2}
                            placeholderTextColor={Colors.textPlaceholder}
                        />
                    </View>
                    <View style={[styles.inputGroup, { flex: 1 }]}>
                        <Text style={styles.label}>MM</Text>
                        <TextInput
                            style={styles.input}
                            value={month}
                            onChangeText={setMonth}
                            placeholder="01"
                            keyboardType="number-pad"
                            maxLength={2}
                            placeholderTextColor={Colors.textPlaceholder}
                        />
                    </View>
                    <View style={[styles.inputGroup, { flex: 2 }]}>
                        <Text style={styles.label}>YYYY</Text>
                        <TextInput
                            style={styles.input}
                            value={year}
                            onChangeText={setYear}
                            placeholder="2000"
                            keyboardType="number-pad"
                            maxLength={4}
                            placeholderTextColor={Colors.textPlaceholder}
                        />
                    </View>
                </View>
                <Text style={styles.helperText}>We use this to calculate your calorie needs.</Text>
            </View>

            <TouchableOpacity
                style={[styles.nextButton, !isValid && styles.nextButtonDisabled]}
                onPress={onNext}
                disabled={!isValid}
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
    contentContainer: {
        marginTop: 40,
        alignItems: 'center',
    },
    iconWrapper: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#F0F9F4',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
    },
    inputsRow: {
        flexDirection: 'row',
        gap: 12,
        width: '100%',
    },
    inputGroup: {
        gap: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    input: {
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 20,
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.text,
        borderWidth: 1,
        borderColor: Colors.border,
        textAlign: 'center',
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    helperText: {
        marginTop: 20,
        color: Colors.textSecondary,
        fontSize: 14,
        textAlign: 'center',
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
