import React, { useEffect } from 'react';
import { ViewStyle } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated';

interface AnimatedViewProps {
  children: React.ReactNode;
  style?: ViewStyle;
  animationType?: 'fadeIn' | 'slideUp' | 'scale' | 'bounce';
  delay?: number;
  duration?: number;
}

export function AnimatedView({ 
  children, 
  style, 
  animationType = 'fadeIn',
  delay = 0,
  duration = 500
}: AnimatedViewProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    const animate = () => {
      switch (animationType) {
        case 'fadeIn':
          opacity.value = withDelay(delay, withTiming(1, { duration }));
          break;
        case 'slideUp':
          opacity.value = withDelay(delay, withTiming(1, { duration }));
          translateY.value = withDelay(delay, withSpring(0, { damping: 15, stiffness: 150 }));
          break;
        case 'scale':
          opacity.value = withDelay(delay, withTiming(1, { duration }));
          scale.value = withDelay(delay, withSpring(1, { damping: 15, stiffness: 150 }));
          break;
        case 'bounce':
          opacity.value = withDelay(delay, withTiming(1, { duration }));
          scale.value = withDelay(delay, withSequence(
            withTiming(1.1, { duration: 200 }),
            withSpring(1, { damping: 10, stiffness: 100 })
          ));
          break;
      }
    };

    animate();
  }, [animationType, delay, duration]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [
        { translateY: translateY.value },
        { scale: scale.value }
      ]
    };
  });

  return (
    <Animated.View style={[animatedStyle, style]}>
      {children}
    </Animated.View>
  );
}

