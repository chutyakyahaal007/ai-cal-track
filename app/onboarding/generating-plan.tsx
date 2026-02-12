import { useUser } from '@clerk/clerk-expo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { doc, updateDoc } from 'firebase/firestore';
import { CheckmarkCircle02Icon, CircleIcon } from 'hugeicons-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { db } from '../../config/firebase';
import { Colors } from '../../constants/Colors';
import { generateNutritionPlan } from '../../services/aiService';

export default function GeneratingPlanScreen() {
    const router = useRouter();
    const { user } = useUser();
    const params = useLocalSearchParams();

    // Checklist State
    const [activeStepIndex, setActiveStepIndex] = useState(0);
    const [isAiReady, setIsAiReady] = useState(false);
    const aiDataRef = useRef<any>(null);

    const steps = [
        "Analyzing your profile...",
        "Calculating daily calorie needs...",
        "Optimizing macro split...",
        "Generating workout strategy...",
        "Finalizing your plan..."
    ];

    useEffect(() => {
        // AI Generation in Background
        const generatePlan = async () => {
            if (!user) return;

            try {
                let userData = params;
                if (!userData || Object.keys(userData).length === 0) {
                    const storedProfile = await AsyncStorage.getItem('userProfile');
                    if (storedProfile) {
                        userData = JSON.parse(storedProfile);
                    }
                }

                const plan = await generateNutritionPlan(userData);

                // Save Logic (Store in ref to use later)
                const userRef = doc(db, "user", user.id);

                // We'll save to DB/Storage here to ensure it's done before we say "Ready"
                await Promise.all([
                    updateDoc(userRef, {
                        nutritionPlan: plan,
                        isOnboardingCompleted: true,
                        updatedAt: new Date().toISOString()
                    }),
                    AsyncStorage.setItem('nutritionPlan', JSON.stringify(plan)),
                    AsyncStorage.setItem(`isOnboardingCompleted_${user.id}`, 'true')
                ]);

                aiDataRef.current = plan;
                setIsAiReady(true);

            } catch (error) {
                console.error("Plan Generation Error:", error);
                router.replace('/');
            }
        };

        generatePlan();
    }, [user]);


    // Checklist Timer Logic
    useEffect(() => {
        // If we haven't reached the last step, advance every 1.5s
        if (activeStepIndex < steps.length - 1) {
            const timer = setTimeout(() => {
                setActiveStepIndex(prev => prev + 1);
            }, 1500);
            return () => clearTimeout(timer);
        } else {
            // We are at the last step ("Finalizing...")
            // Wait for AI to be ready
            if (isAiReady) {
                const timer = setTimeout(() => {
                    router.replace('/onboarding/plan-result');
                }, 1000); // Short pause on "Finalizing" checkmark
                return () => clearTimeout(timer);
            }
        }
    }, [activeStepIndex, isAiReady]);


    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Building Your Plan</Text>

                <View style={styles.checklistContainer}>
                    {steps.map((step, index) => {
                        // Determine status
                        const isCompleted = index < activeStepIndex || (index === activeStepIndex && index === steps.length - 1 && isAiReady);
                        const isActive = index === activeStepIndex && !(index === steps.length - 1 && isAiReady);

                        // For the very last step, it stays active until AI is ready

                        return (
                            <View key={index} style={styles.stepRow}>
                                <View style={styles.iconContainer}>
                                    {isCompleted ? (
                                        <CheckmarkCircle02Icon size={28} color={Colors.primary} variant="stroke" />
                                    ) : isActive ? (
                                        <ActivityIndicator size="small" color={Colors.primary} />
                                    ) : (
                                        <CircleIcon size={28} color={Colors.border} variant="stroke" />
                                    )}
                                </View>
                                <Text style={[
                                    styles.stepText,
                                    isCompleted && styles.stepTextCompleted,
                                    isActive && styles.stepTextActive
                                ]}>
                                    {step}
                                </Text>
                            </View>
                        );
                    })}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        padding: 32,
    },
    content: {
        width: '100%',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 40,
        textAlign: 'center',
    },
    checklistContainer: {
        gap: 24,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    iconContainer: {
        width: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepText: {
        fontSize: 18,
        color: Colors.textSecondary,
        fontWeight: '500',
    },
    stepTextActive: {
        color: Colors.text,
        fontWeight: 'bold',
    },
    stepTextCompleted: {
        color: Colors.text, // Keep it readable
    }
});
