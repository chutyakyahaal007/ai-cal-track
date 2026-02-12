import { useAuth, useUser } from "@clerk/clerk-expo";
import { Redirect, useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { db } from "@/config/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { doc, getDoc } from "firebase/firestore";
import { Colors } from "../constants/Colors";

export default function Index() {
  const { isSignedIn, signOut, isLoaded } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const [checkingOnboarding, setCheckingOnboarding] = React.useState(true);

  // Check onboarding status
  React.useEffect(() => {
    if (isSignedIn && user) {
      const checkOnboarding = async () => {
        try {
          // 1. Check AsyncStorage first for speed - User Specific
          const storageKey = `isOnboardingCompleted_${user.id}`;
          const localStatus = await AsyncStorage.getItem(storageKey);

          if (localStatus === 'true') {
            setCheckingOnboarding(false);
            return;
          }

          // 2. Check Firestore
          const userDocRef = doc(db, "user", user.id);
          const userDoc = await getDoc(userDocRef);

          if (userDoc.exists() && userDoc.data().isOnboardingCompleted) {
            // Update local storage for next time
            await AsyncStorage.setItem(storageKey, 'true');
            setCheckingOnboarding(false);
          } else {
            // Not completed, redirect
            router.replace('/onboarding');
          }
        } catch (error) {
          console.error("Error checking onboarding:", error);
          setCheckingOnboarding(false); // Fallback to allow access or handle error
        }
      };
      checkOnboarding();
    } else if (!isSignedIn) {
      setCheckingOnboarding(false);
    }
  }, [isSignedIn, user]);

  if (!isLoaded || checkingOnboarding) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </SafeAreaView>
    );
  }

  if (isSignedIn) {
    return <Redirect href="/(tabs)" />;
  } else {
    return <Redirect href="/sign-in" />;
  }



  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require("../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Hello, {user?.firstName}!</Text>
        <Text style={styles.subtitle}>Welcome to AI Calorie Tracker</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today's Summary</Text>
          <Text style={styles.cardText}>No data yet. Start tracking!</Text>
        </View>

        <TouchableOpacity style={styles.signOutButton} onPress={() => signOut()}>
          <Text style={styles.signOutButtonText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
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
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 20,
    borderRadius: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 40,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    width: '100%',
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
    marginBottom: 40,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  cardText: {
    color: Colors.textSecondary,
  },
  signOutButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: Colors.error,
    borderRadius: 12,
  },
  signOutButtonText: {
    color: Colors.white,
    fontWeight: '600',
  },
});
