import { Colors } from '@/constants/Colors';
import { Tabs } from 'expo-router';
import { ChartHistogramIcon, Home01Icon, PlusSignIcon, UserIcon } from 'hugeicons-react-native';
import React from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarShowLabel: false,
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: '#CDCDE0',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <View style={styles.iconContainer}>
                            <Home01Icon size={24} color={color} variant="stroke" />
                        </View>
                    ),
                }}
            />

            <Tabs.Screen
                name="analytics"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <View style={styles.iconContainer}>
                            <ChartHistogramIcon size={24} color={color} variant="stroke" />
                        </View>
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <View style={styles.iconContainer}>
                            <UserIcon size={24} color={color} variant="stroke" />
                        </View>
                    ),
                }}
            />

            {/* Dummy screen for the Floating Action Button */}
            <Tabs.Screen
                name="add-log"
                options={{
                    tabBarLabel: '',
                    // Use a custom button for this tab
                    tabBarButton: (props) => (
                        <TouchableOpacity
                            style={styles.floatingButton}
                            onPress={() => {
                                // Handle button press (e.g., open modal)
                                console.log("Add button pressed");
                            }}
                        >
                            <PlusSignIcon size={32} color={Colors.white} variant="stroke" />
                        </TouchableOpacity>
                    ),
                }}
                listeners={() => ({
                    tabPress: (e) => {
                        // Prevent default navigation
                        e.preventDefault();
                    },
                })}
            />

        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
        elevation: 10,
        backgroundColor: Colors.white,
        borderRadius: 30,
        height: 70,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: 5,
                },
                shadowOpacity: 0.15,
                shadowRadius: 10,
            },
            android: {
                elevation: 10,
            },
            web: {
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: 5,
                },
                shadowOpacity: 0.15,
                shadowRadius: 10,
                left: '50%',
                transform: [{ translateX: '-50%' }], // Centering trick for web
                width: '90%',
                maxWidth: 400,
            }
        }),
        borderTopWidth: 0,
        alignItems: 'center',
        justifyContent: 'space-around',
        flexDirection: 'row',
        paddingBottom: 0,
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: 50,
    },
    floatingButton: {
        backgroundColor: Colors.primary,
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        // Removed generic top offset to keep it inline
        shadowColor: Colors.primary,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    }
});
