import { useOAuth, useSignUp } from '@clerk/clerk-expo';
import { AntDesign } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import * as WebBrowser from "expo-web-browser";
import * as React from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWarmUpBrowser } from "../hooks/useWarmUpBrowser";
import { saveUserToFirestore } from '../services/userService';

WebBrowser.maybeCompleteAuthSession();

export default function SignUpScreen() {
    useWarmUpBrowser();
    const { isLoaded, signUp, setActive } = useSignUp();
    const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });
    const router = useRouter();

    const [emailAddress, setEmailAddress] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [pendingVerification, setPendingVerification] = React.useState(false);
    const [code, setCode] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);

    // Handle Sign Up
    const onSignUpPress = async () => {
        if (!isLoaded) return;
        setIsLoading(true);

        try {
            await signUp.create({
                emailAddress,
                password,
            });

            await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
            setPendingVerification(true);
        } catch (err: any) {
            console.error(JSON.stringify(err, null, 2));
            alert(err.errors[0].message);
        } finally {
            setIsLoading(false);
        }
    };

    // Handle Verification
    const onPressVerify = async () => {
        if (!isLoaded) return;
        setIsLoading(true);

        try {
            const completeSignUp = await signUp.attemptEmailAddressVerification({
                code,
            });

            if (completeSignUp.status === 'complete') {
                await setActive({ session: completeSignUp.createdSessionId });


                // Save user to Firestore
                const userId = completeSignUp.createdUserId;
                if (userId && emailAddress) {
                    await saveUserToFirestore(userId, emailAddress);
                }


                router.replace('/');
            } else {
                console.error(JSON.stringify(completeSignUp, null, 2));
                alert('Verification failed. Please try again.');
            }
        } catch (err: any) {
            console.error(JSON.stringify(err, null, 2));
            alert(err.errors[0].message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <Image
                            source={require("../assets/images/logo.png")}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                        <Text style={styles.title}>Create Account</Text>
                        <Text style={styles.subtitle}>Join us and start your journey</Text>
                    </View>

                    <TouchableOpacity style={styles.googleButton} onPress={async () => {
                        try {
                            const { createdSessionId, setActive: setGoogleActive, signUp: googleSignUp, signIn: googleSignIn } = await startOAuthFlow();

                            if (createdSessionId) {
                                await setGoogleActive?.({ session: createdSessionId });

                                // Get user ID from the session or sign-up object if available
                                // Note: OAuth flow might be sign-in or sign-up. 
                                // Ideally, we should check createdUserId from clerk response if available in this flow,
                                // but startOAuthFlow returns a limited set. 
                                // A common pattern is to fetch the user *after* setting active.
                                // However, we can't easily get the user object synchronously here without `useUser` hook which updates after re-render.
                                // But `startOAuthFlow` usually handles the session.

                                // To save user data reliably for OAuth, we might need to rely on the fact that if we have a session, we are logged in.
                                // But we don't have the user ID explicitly returned in all cases of `startOAuthFlow` result destructuring in older versions?
                                // Actually, `startOAuthFlow` returns `createdUserId` if it was a sign up, or `setActive` can be used.

                                // Let's inspect the `googleSignUp` or `googleSignIn` resource to get the ID.
                                const userId = googleSignUp?.createdUserId;
                                const email = googleSignUp?.emailAddress;

                                if (userId) {
                                    await saveUserToFirestore(userId, email || "");
                                }

                                router.replace("/");
                            }
                        } catch (err) {
                            console.error("OAuth error", err);
                        }
                    }}>
                        <AntDesign name="google" size={24} color={Colors.googleButton} style={styles.googleIcon} />
                        <Text style={styles.googleButtonText}>Sign up with Google</Text>
                    </TouchableOpacity>

                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>OR</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {!pendingVerification ? (
                        <View style={styles.form}>
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Email Address</Text>
                                <TextInput
                                    autoCapitalize="none"
                                    value={emailAddress}
                                    placeholder="Enter your email"
                                    placeholderTextColor={Colors.textPlaceholder}
                                    onChangeText={(email) => setEmailAddress(email)}
                                    style={styles.input}
                                />
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Password</Text>
                                <TextInput
                                    value={password}
                                    placeholder="Create a password"
                                    placeholderTextColor={Colors.textPlaceholder}
                                    secureTextEntry={true}
                                    onChangeText={(password) => setPassword(password)}
                                    style={styles.input}
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.button}
                                onPress={onSignUpPress}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color={Colors.white} />
                                ) : (
                                    <Text style={styles.buttonText}>Sign Up</Text>
                                )}
                            </TouchableOpacity>

                            <View style={styles.footer}>
                                <Text style={styles.footerText}>Already have an account?</Text>
                                <Link href="/sign-in" asChild>
                                    <TouchableOpacity>
                                        <Text style={styles.linkText}>Sign In</Text>
                                    </TouchableOpacity>
                                </Link>
                            </View>
                        </View>
                    ) : (
                        <View style={styles.form}>
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Verification Code</Text>
                                <TextInput
                                    value={code}
                                    placeholder="Enter code from email"
                                    placeholderTextColor={Colors.textPlaceholder}
                                    onChangeText={(code) => setCode(code)}
                                    style={styles.input}
                                    keyboardType="number-pad"
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.button}
                                onPress={onPressVerify}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color={Colors.white} />
                                ) : (
                                    <Text style={styles.buttonText}>Verify Email</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

import { Colors } from "../constants/Colors";

// ... (existing imports/code)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logo: {
        width: 80,
        height: 80,
        marginBottom: 20,
        borderRadius: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    form: {
        width: '100%',
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: Colors.text,
        borderWidth: 1,
        borderColor: Colors.border,
        shadowColor: Colors.shadow,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 3.84,
        elevation: 2,
    },
    button: {
        backgroundColor: Colors.primary,
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: Colors.primary,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    buttonText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 24,
        gap: 8,
    },
    footerText: {
        color: Colors.textSecondary,
        fontSize: 14,
    },
    linkText: {
        color: Colors.primary,
        fontSize: 14,
        fontWeight: 'bold',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.border,
    },
    dividerText: {
        marginHorizontal: 10,
        color: Colors.textSecondary,
        fontSize: 14,
    },
    googleButton: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
        shadowColor: Colors.shadow,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 3.84,
        elevation: 2,
        marginBottom: 20,
    },
    googleButtonText: {
        color: Colors.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    googleIcon: {
        marginRight: 10,
    },
});
