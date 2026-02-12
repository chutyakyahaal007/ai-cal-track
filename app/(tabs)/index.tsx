import { Colors } from '@/constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router'; // Use focus effect to reload data when tab is visited
import { Add01Icon, DropletIcon, MinusSignIcon, PlusSignIcon } from 'hugeicons-react-native';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CalorieRing from '../../components/dashboard/CalorieRing';
import MacroCard from '../../components/dashboard/MacroCard';

export default function HomeScreen() {
    const [plan, setPlan] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // Mock Data for "Today" (In a real app, this comes from a daily log)
    const [consumed, setConsumed] = useState({
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
        water: 0
    });

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        try {
            setLoading(true);
            const storedPlan = await AsyncStorage.getItem('nutritionPlan');
            if (storedPlan) {
                setPlan(JSON.parse(storedPlan));
            }
            // Load daily logs here in the future
        } catch (e) {
            console.error("Failed to load dashboard data", e);
        } finally {
            setLoading(false);
        }
    };

    const parseMacro = (macroString: string) => {
        return parseInt(macroString?.replace(/[^0-9]/g, '') || '0', 10);
    };

    const updateWater = (change: number) => {
        setConsumed(prev => ({
            ...prev,
            water: Math.max(0, prev.water + change)
        }));
    };

    if (loading) {
        return (
            <View style={[styles.container, styles.center]}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    if (!plan) {
        return (
            <View style={[styles.container, styles.center]}>
                <Text>No plan found. Please complete adding a plan.</Text>
            </View>
        );
    }

    const targetCalories = plan.calories;
    const targetProtein = parseMacro(plan.macros.protein);
    const targetCarbs = parseMacro(plan.macros.carbs);
    const targetFats = parseMacro(plan.macros.fats);

    // Parse water target (e.g. "2.5L" -> 2.5 -> 10 glasses? Let's just assume glasses for now or use the string)
    // For simplicity, let's track glasses (250ml)
    const waterTargetGlasses = 8;

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Today's Progress</Text>
                    <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
                </View>
                <TouchableOpacity style={styles.profileButton}>
                    {/* User Avatar or Initial could go here */}
                </TouchableOpacity>
            </View>

            {/* Main Calorie Ring */}
            <View style={styles.ringContainer}>
                <CalorieRing
                    target={targetCalories}
                    consumed={consumed.calories}
                    radius={100}
                    strokeWidth={15}
                />
                <View style={styles.calorieInfo}>
                    <View style={styles.calorieItem}>
                        <Text style={styles.calorieLabel}>Eaten</Text>
                        <Text style={styles.calorieValue}>{consumed.calories}</Text>
                    </View>
                    <View style={styles.calorieItem}>
                        <Text style={styles.calorieLabel}>Burned</Text>
                        <Text style={styles.calorieValue}>0</Text>
                    </View>
                </View>
            </View>

            {/* Macros */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Macronutrients</Text>
                <View style={styles.macroRow}>
                    <View style={{ flex: 1 }}>
                        <MacroCard
                            title="Protein"
                            consumed={consumed.protein}
                            target={targetProtein}
                            color="#FF6B6B" // Red-ish
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <MacroCard
                            title="Carbs"
                            consumed={consumed.carbs}
                            target={targetCarbs}
                            color="#4ECDC4" // Teal-ish
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <MacroCard
                            title="Fats"
                            consumed={consumed.fats}
                            target={targetFats}
                            color="#FFE66D" // Yellow-ish
                        />
                    </View>
                </View>
            </View>

            {/* Water Tracker */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Hydration</Text>
                <View style={styles.waterCard}>
                    <View style={styles.waterInfo}>
                        <DropletIcon size={32} color="#3B82F6" />
                        <View>
                            <Text style={styles.waterValue}>{consumed.water} / {waterTargetGlasses} glasses</Text>
                            <Text style={styles.waterLabel}>Target: {plan.water}</Text>
                        </View>
                    </View>
                    <View style={styles.waterControls}>
                        <TouchableOpacity onPress={() => updateWater(-1)} style={styles.roundBtn}>
                            <MinusSignIcon size={20} color={Colors.primary} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => updateWater(1)} style={[styles.roundBtn, styles.addBtn]}>
                            <PlusSignIcon size={20} color={Colors.white} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Quick Add Actions */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Quick Add</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickAddRow}>
                    {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map((meal) => (
                        <TouchableOpacity key={meal} style={styles.actionButton}>
                            <View style={styles.actionIcon}>
                                <Add01Icon size={20} color={Colors.white} />
                            </View>
                            <Text style={styles.actionText}>{meal}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Bottom spacer for floating tab bar */}
            <View style={{ height: 100 }} />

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
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.text,
    },
    date: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    profileButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E0E0E0',
    },
    ringContainer: {
        alignItems: 'center',
        marginBottom: 32,
        backgroundColor: Colors.white,
        padding: 24,
        borderRadius: 24,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    calorieInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        marginTop: 20,
    },
    calorieItem: {
        alignItems: 'center',
    },
    calorieLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    calorieValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 16,
    },
    macroRow: {
        flexDirection: 'row',
        gap: 12,
    },
    waterCard: {
        backgroundColor: '#F0F9FF',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#BAE6FD',
    },
    waterInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    waterValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0369A1',
    },
    waterLabel: {
        fontSize: 12,
        color: '#0EA5E9',
    },
    waterControls: {
        flexDirection: 'row',
        gap: 12,
    },
    roundBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    addBtn: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    quickAddRow: {
        gap: 12,
    },
    actionButton: {
        backgroundColor: Colors.white, // or Colors.primary
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        gap: 8,
        elevation: 1,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    actionIcon: {
        backgroundColor: Colors.primary,
        borderRadius: 12,
        padding: 4,
    },
    actionText: {
        fontWeight: '600',
        color: Colors.text,
    }
});
