import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform, 
  Alert,
  ActivityIndicator
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Phone, ShieldCheck, ArrowRight } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { useStore } from '../../store/useStore';

export const OTPLoginScreen = () => {
  const navigation = useNavigation<any>();
  const login = useStore((state) => state.login);
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [isLoading, setIsLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(30);

  const otpRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 'OTP' && resendCountdown > 0) {
      interval = setInterval(() => {
        setResendCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, resendCountdown]);

  const handleSendOTP = () => {
    if (phoneNumber.length !== 10) {
      Alert.alert('Invalid Phone', 'Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!name.trim()) {
      Alert.alert('Name Required', 'Please enter your name to personalize your orders.');
      return;
    }
    
    setIsLoading(true);
    // Simulate API request
    setTimeout(() => {
      setIsLoading(false);
      setStep('OTP');
      setResendCountdown(30);
    }, 1500);
  };

  const handleVerifyOTP = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit OTP code sent to your phone.');
      return;
    }
    
    setIsLoading(true);
    // Simulate verification
    setTimeout(() => {
      setIsLoading(false);
      login(`+91 ${phoneNumber}`, name);
      navigation.navigate('MainTabs' as any);
    }, 1500);
  };

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance cursor
    if (value !== '' && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setResendCountdown(30);
    Alert.alert('OTP Resent', 'A new 6-digit verification code has been sent.');
  };

  const isPhoneValid = phoneNumber.length === 10 && name.trim().length > 0;
  const isOtpComplete = otp.every(digit => digit.length === 1);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.container}>
          {/* Top Branding */}
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoEmoji}>🌶️</Text>
            </View>
            <Text style={styles.brandTitle}>Abba Emi Ruchi Andi</Text>
            <Text style={styles.brandSubtitle}>అమ్మ చేతి రుచి... మీ ఇంటికి</Text>
          </View>

          {step === 'PHONE' ? (
            /* PHONE ENTRY STEP */
            <View style={styles.formContainer}>
              <Text style={styles.title}>Welcome Back!</Text>
              <Text style={styles.subtitle}>Enter your details to sign in or create an account</Text>
              
              <View style={styles.inputLabelContainer}>
                <Text style={styles.inputLabel}>Full Name</Text>
              </View>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your name"
                  placeholderTextColor={COLORS.muted}
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                />
              </View>

              <View style={styles.inputLabelContainer}>
                <Text style={styles.inputLabel}>Phone Number</Text>
              </View>
              <View style={styles.inputWrapper}>
                <Text style={styles.prefix}>+91</Text>
                <TextInput
                  style={[styles.input, { paddingLeft: 8 }]}
                  placeholder="Enter 10-digit mobile number"
                  placeholderTextColor={COLORS.muted}
                  value={phoneNumber}
                  onChangeText={(text) => setPhoneNumber(text.replace(/[^0-9]/g, ''))}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>

              <TouchableOpacity
                style={[styles.submitButton, !isPhoneValid && styles.disabledButton]}
                disabled={!isPhoneValid || isLoading}
                onPress={handleSendOTP}
                activeOpacity={0.8}
              >
                {isLoading ? (
                  <ActivityIndicator color={COLORS.white} />
                ) : (
                  <>
                    <Text style={styles.buttonText}>Get OTP</Text>
                    <ArrowRight size={18} color={COLORS.white} />
                  </>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            /* OTP VERIFICATION STEP */
            <View style={styles.formContainer}>
              <Text style={styles.title}>Verify OTP</Text>
              <Text style={styles.subtitle}>
                We sent a 6-digit verification code to +91 {phoneNumber}
              </Text>

              <View style={styles.otpGrid}>
                {otp.map((digit, idx) => (
                  <TextInput
                    key={idx}
                    ref={(el) => { otpRefs.current[idx] = el; }}
                    style={styles.otpBox}
                    maxLength={1}
                    keyboardType="number-pad"
                    value={digit}
                    onChangeText={(val) => handleOtpChange(val, idx)}
                    onKeyPress={(e) => handleOtpKeyPress(e, idx)}
                  />
                ))}
              </View>

              <TouchableOpacity
                style={[styles.submitButton, !isOtpComplete && styles.disabledButton]}
                disabled={!isOtpComplete || isLoading}
                onPress={handleVerifyOTP}
                activeOpacity={0.8}
              >
                {isLoading ? (
                  <ActivityIndicator color={COLORS.white} />
                ) : (
                  <>
                    <Text style={styles.buttonText}>Verify & Proceed</Text>
                    <ShieldCheck size={18} color={COLORS.white} />
                  </>
                )}
              </TouchableOpacity>

              {/* Resend Option */}
              <View style={styles.resendContainer}>
                {resendCountdown > 0 ? (
                  <Text style={styles.resendText}>
                    Resend code in <Text style={styles.timer}>{resendCountdown}s</Text>
                  </Text>
                ) : (
                  <TouchableOpacity onPress={handleResend} activeOpacity={0.7}>
                    <Text style={styles.resendLink}>Resend OTP</Text>
                  </TouchableOpacity>
                )}
              </View>

              <TouchableOpacity 
                onPress={() => setStep('PHONE')} 
                style={styles.backLink}
                activeOpacity={0.7}
              >
                <Text style={styles.backLinkText}>Change Phone Number</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Secure Signals */}
          <Text style={styles.secureFooter}>🔒 Secure Verification powered by JWT</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 16,
  },
  logoEmoji: {
    fontSize: 36,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  brandSubtitle: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 2,
  },
  formContainer: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.muted,
    marginBottom: 24,
    lineHeight: 20,
  },
  inputLabelContainer: {
    marginBottom: 6,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
    marginBottom: 16,
    backgroundColor: COLORS.background,
  },
  prefix: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
    paddingRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.dark,
    height: '100%',
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  disabledButton: {
    backgroundColor: COLORS.primary,
    opacity: 0.5,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  otpGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  otpBox: {
    width: 44,
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    backgroundColor: COLORS.background,
  },
  resendContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  resendText: {
    fontSize: 14,
    color: COLORS.muted,
  },
  timer: {
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  resendLink: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  backLink: {
    alignItems: 'center',
    marginTop: 8,
  },
  backLinkText: {
    fontSize: 13,
    color: COLORS.muted,
    textDecorationLine: 'underline',
  },
  secureFooter: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 24,
  },
});
export default OTPLoginScreen;
