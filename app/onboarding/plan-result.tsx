import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { CheckmarkCircle02Icon, Dish01Icon, DropletIcon, Dumbbell01Icon, FireIcon } from 'hugeicons-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function PlanResultScreen() {
    const router = useRouter();
    const [plan, setPlan] = useState<any>(null);

    useEffect(() => {
        const loadPlan = async () => {
            const storedPlan = await AsyncStorage.getItem('nutritionPlan');
            if (storedPlan) {
                setPlan(JSON.parse(storedPlan));
            }
        };
        loadPlan();
    }, []);

    const handleStart = () => {
        router.replace('/');
    };

    if (!plan) {
        return (
            <View style={[styles.container, styles.center]}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <CheckmarkCircle02Icon size={80} color={Colors.primary} variant="solid" />
                <Text style={styles.title}>Your Plan is Ready!</Text>
                <Text style={styles.subtitle}>Here is your personalized daily nutrition breakdown.</Text>
            </View>

            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <FireIcon size={24} color={Colors.primary} variant="solid" />
                    <Text style={styles.cardTitle}>Daily Calories</Text>
                </View>
                <Text style={styles.caloriesText}>{plan.calories.toLocaleString()} kcal</Text>
            </View>

            <View style={styles.row}>
                <View style={[styles.card, styles.halfCard]}>
                    <View style={styles.cardHeader}>
                        <Dish01Icon size={24} color={Colors.primary} variant="solid" />
                        <Text style={styles.cardTitle}>Protein</Text>
                    </View>
                    <Text style={styles.macroText}>{plan.macros.protein}</Text>
                </View>
                <View style={[styles.card, styles.halfCard]}>
                    <View style={styles.cardHeader}>
                        <Dish01Icon size={24} color="#F59E0B" variant="solid" />
                        <Text style={styles.cardTitle}>Carbs</Text>
                    </View>
                    <Text style={styles.macroText}>{plan.macros.carbs}</Text>
                </View>
            </View>

            <View style={styles.row}>
                <View style={[styles.card, styles.halfCard]}>
                    <View style={styles.cardHeader}>
                        <Dish01Icon size={24} color="#10B981" variant="solid" />
                        <Text style={styles.cardTitle}>Fats</Text>
                    </View>
                    <Text style={styles.macroText}>{plan.macros.fats}</Text>
                </View>
                <View style={[styles.card, styles.halfCard]}>
                    <View style={styles.cardHeader}>
                        <DropletIcon size={24} color="#3B82F6" variant="solid" />
                        <Text style={styles.cardTitle}>Water</Text>
                    </View>
                    <Text style={styles.macroText}>{plan.water}</Text>
                </View>
            </View>

            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Dumbbell01Icon size={24} color={Colors.primary} variant="solid" />
                    <Text style={styles.cardTitle}>Workout Strategy</Text>
                </View>
                <Text style={styles.adviceText}>{plan.workoutRecommendation}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Coach's Advice</Text>
                <Text style={styles.adviceText}>{plan.advice}</Text>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleStart}>
                <Text style={styles.buttonText}>Start Tracking</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: 24,
        paddingTop: 60,
        gap: 16,
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginTop: 16,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    row: {
        flexDirection: 'row',
        gap: 16,
    },
    card: {
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 20,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    halfCard: {
        flex: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    caloriesText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    macroText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.text,
    },
    adviceText: {
        fontSize: 16,
        color: Colors.text,
        lineHeight: 24,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 32,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    buttonText: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
});
