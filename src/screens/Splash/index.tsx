import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, Animated, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/theme';
import { useStore } from '../../store/useStore';

export const SplashScreen = () => {
  const navigation = useNavigation<any>();
  const { isAuthenticated } = useStore();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.9);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      if (isAuthenticated) {
        navigation.navigate('MainTabs' as any);
      } else {
        navigation.navigate('Login' as any);
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.logoCircle}>
          <Text style={styles.emojiLogo}>🌶️</Text>
        </View>
        <Text style={styles.title}>ABBA EMI RUCHI ANDI</Text>
        <Text style={styles.teluguTitle}>అబ్బా ఏమి రుచి అండి</Text>
        <View style={styles.divider} />
        <Text style={styles.tagline}>"Amma Chethi Ruchi... Mee Intiki"</Text>
        <Text style={styles.teluguTagline}>అమ్మ చేతి రుచి... మీ ఇంటికి</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 24,
  },
  emojiLogo: {
    fontSize: 50,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  teluguTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 4,
  },
  divider: {
    width: 40,
    height: 3,
    backgroundColor: COLORS.secondary,
    marginVertical: 16,
    borderRadius: 1.5,
  },
  tagline: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.dark,
    fontStyle: 'italic',
  },
  teluguTagline: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 4,
  },
});
export default SplashScreen;
