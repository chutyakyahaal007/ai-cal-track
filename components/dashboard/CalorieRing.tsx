import { Colors } from '@/constants/Colors';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, G } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface CalorieRingProps {
    target: number;
    consumed: number;
    radius?: number;
    strokeWidth?: number;
}

export default function CalorieRing({
    target = 2000,
    consumed = 0,
    radius = 60,
    strokeWidth = 12
}: CalorieRingProps) {
    const innerRadius = radius - strokeWidth / 2;
    const circumference = 2 * Math.PI * innerRadius;

    // Progress calculation (clamp between 0 and 1)
    const progress = Math.min(Math.max(consumed / target, 0), 1);
    const animatedProgress = useSharedValue(0);

    useEffect(() => {
        animatedProgress.value = withTiming(progress, { duration: 1000 });
    }, [progress]);

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset: circumference * (1 - animatedProgress.value),
    }));

    const remaining = Math.max(target - consumed, 0);

    return (
        <View style={styles.container}>
            <Svg width={radius * 2} height={radius * 2} viewBox={`0 0 ${radius * 2} ${radius * 2}`}>
                <G rotation="-90" origin={`${radius}, ${radius}`}>
                    {/* Background Circle */}
                    <Circle
                        cx={radius}
                        cy={radius}
                        r={innerRadius}
                        stroke={Colors.border}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeOpacity={0.3}
                    />
                    {/* Foreground Circle */}
                    <AnimatedCircle
                        cx={radius}
                        cy={radius}
                        r={innerRadius}
                        stroke={Colors.primary}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={[circumference]}
                        animatedProps={animatedProps}
                        strokeLinecap="round"
                    />
                </G>
            </Svg>
            <View style={styles.textContainer}>
                <Text style={styles.value}>{remaining}</Text>
                <Text style={styles.label}>Kcal Left</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    textContainer: {
        position: 'absolute',
        alignItems: 'center',
    },
    value: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.text,
    },
    label: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
});
