import { useUser } from '@clerk/clerk-expo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert } from 'react-native';
import { saveUserToFirestore } from '../../services/userService';

import StepBirthdate from '../../components/onboarding/StepBirthdate';
import StepGender from '../../components/onboarding/StepGender';
import StepGoal from '../../components/onboarding/StepGoal';
import StepMeasurements from '../../components/onboarding/StepMeasurements';
import StepWorkout from '../../components/onboarding/StepWorkout';
import OnboardingLayout from './layout';

export default function OnboardingScreen() {
    const router = useRouter();
    const { user } = useUser();
    const [currentStep, setCurrentStep] = useState(0);
    const [isSaving, setIsSaving] = useState(false);

    // Form State
    const [gender, setGender] = useState('');
    const [goal, setGoal] = useState('');
    const [workoutFrequency, setWorkoutFrequency] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [birthMonth, setBirthMonth] = useState('');
    const [birthYear, setBirthYear] = useState('');
    const [heightFeet, setHeightFeet] = useState('');
    const [heightInches, setHeightInches] = useState('');
    const [weight, setWeight] = useState('');

    const totalSteps = 5;

    const nextStep = () => {
        if (currentStep < totalSteps - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleFinish = async () => {
        if (!user) return;
        setIsSaving(true);

        const userData = {
            gender,
            goal,
            workoutFrequency,
            birthDate: `${birthYear}-${birthMonth}-${birthDate}`,
            height: `${heightFeet}ft ${heightInches}in`,
            weight: `${weight}kg`,
            // isOnboardingCompleted: true, // Don't set this yet, wait for plan generation
        };

        try {
            // Save to Firestore (Partial update)
            await saveUserToFirestore(user.id, user.primaryEmailAddress?.emailAddress || "", userData);

            // Save to AsyncStorage
            await AsyncStorage.setItem('userProfile', JSON.stringify(userData));

            // Navigate to Generating Plan Screen
            // Pass data as params or rely on AsyncStorage/Firestore
            router.replace('/onboarding/generating-plan');
        } catch (error) {
            console.error("Error saving onboarding data:", error);
            Alert.alert("Error", "Failed to save data. Please try again.");
            setIsSaving(false);
        }
        // Note: setIsSaving(false) is handled in catch or component unmounts
    };

    const steps = [
        {
            title: "Tell us about yourself",
            subtitle: "To give you a better experience we need to know your gender",
            component: <StepGender gender={gender} setGender={setGender} onNext={nextStep} />
        },
        {
            title: "What is your main goal?",
            subtitle: "This helps us calculate your calories",
            component: <StepGoal goal={goal} setGoal={setGoal} onNext={nextStep} />
        },
        {
            title: "How many days you workout?",
            subtitle: "Select the frequency that best fits your routine",
            component: <StepWorkout workoutFrequency={workoutFrequency} setWorkoutFrequency={setWorkoutFrequency} onNext={nextStep} />
        },
        {
            title: "When were you born?",
            subtitle: "We use this to calculate your calorie needs",
            component: <StepBirthdate
                date={birthDate} setDate={setBirthDate}
                month={birthMonth} setMonth={setBirthMonth}
                year={birthYear} setYear={setBirthYear}
                onNext={nextStep}
            />
        },
        {
            title: "Your Body Measurements",
            subtitle: "Almost done! Just a few more details.",
            component: <StepMeasurements
                heightFeet={heightFeet} setHeightFeet={setHeightFeet}
                heightInches={heightInches} setHeightInches={setHeightInches}
                weight={weight} setWeight={setWeight}
                onFinish={handleFinish}
                isSaving={isSaving}
            />
        }
    ];

    const currentStepData = steps[currentStep];

    return (
        <OnboardingLayout
            title={currentStepData.title}
            subtitle={currentStepData.subtitle}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onBack={currentStep > 0 ? prevStep : undefined}
        >
            {currentStepData.component}
        </OnboardingLayout>
    );
}
