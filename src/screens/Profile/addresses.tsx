import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Alert 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MapPin, Plus, Trash2, CheckCircle2, Home, Briefcase, Landmark } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';
import { Address } from '../../types';

export const AddressManagementScreen = () => {
  const navigation = useNavigation();
  const { addresses, addAddress, deleteAddress, setDefaultAddress } = useStore();

  const [isAdding, setIsAdding] = useState(false);
  const [label, setLabel] = useState('Home'); // Home | Work | Other
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [state, setState] = useState('Telangana');
  const [pincode, setPincode] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  const handleSave = () => {
    if (!line1.trim() || !pincode.trim() || !city.trim() || !state.trim()) {
      Alert.alert('Incomplete Fields', 'Please fill in all mandatory address details.');
      return;
    }

    addAddress({
      label,
      line1,
      line2,
      city,
      state,
      pincode,
      isDefault
    });

    setIsAdding(false);
    // Reset form
    setLine1('');
    setLine2('');
    setPincode('');
    setIsDefault(false);
    Alert.alert('Success', 'Address saved successfully!');
  };

  const getLabelIcon = (addressLabel: string) => {
    switch (addressLabel) {
      case 'Home':
        return <Home size={16} color={COLORS.primary} />;
      case 'Work':
        return <Briefcase size={16} color={COLORS.primary} />;
      default:
        return <Landmark size={16} color={COLORS.primary} />;
    }
  };

  return (
    <View style={styles.container}>
      <Header showBack title="My Delivery Addresses" />

      {isAdding ? (
        /* ADD NEW ADDRESS FORM */
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Add New Address</Text>

            {/* Label Chips */}
            <Text style={styles.inputLabel}>Address Label</Text>
            <View style={styles.labelChips}>
              {['Home', 'Work', 'Other'].map((lbl) => {
                const isSelected = label === lbl;
                return (
                  <TouchableOpacity
                    key={lbl}
                    style={[styles.chip, isSelected && styles.chipSelected]}
                    onPress={() => setLabel(lbl)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{lbl}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Fields */}
            <Text style={styles.inputLabel}>Flat, House No, Building *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Flat 301, Venkat Towers"
              placeholderTextColor={COLORS.muted}
              value={line1}
              onChangeText={setLine1}
            />

            <Text style={styles.inputLabel}>Area, Colony, Street (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Kavuri Hills Phase 2"
              placeholderTextColor={COLORS.muted}
              value={line2}
              onChangeText={setLine2}
            />

            <View style={styles.row}>
              <View style={styles.col}>
                <Text style={styles.inputLabel}>City *</Text>
                <TextInput
                  style={styles.input}
                  value={city}
                  onChangeText={setCity}
                />
              </View>
              <View style={styles.col}>
                <Text style={styles.inputLabel}>State *</Text>
                <TextInput
                  style={styles.input}
                  value={state}
                  onChangeText={setState}
                />
              </View>
            </View>

            <Text style={styles.inputLabel}>Pincode *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 500081"
              placeholderTextColor={COLORS.muted}
              keyboardType="number-pad"
              maxLength={6}
              value={pincode}
              onChangeText={setPincode}
            />

            {/* Default Address Checkbox */}
            <TouchableOpacity 
              style={styles.checkboxRow}
              onPress={() => setIsDefault(!isDefault)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, isDefault && styles.checkboxSelected]}>
                {isDefault && <CheckCircle2 size={16} color={COLORS.primary} fill="#FFF" />}
              </View>
              <Text style={styles.checkboxLabel}>Set as Default Address</Text>
            </TouchableOpacity>

            {/* Actions */}
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
              <Text style={styles.saveBtnText}>Save Address</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsAdding(false)} activeOpacity={0.7}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        /* ADDRESS LIST */
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {addresses.length === 0 ? (
            <View style={styles.emptyContainer}>
              <MapPin size={48} color={COLORS.muted} strokeWidth={1} />
              <Text style={styles.emptyText}>No addresses saved yet.</Text>
            </View>
          ) : (
            addresses.map((item) => (
              <View {...{ key: item.id } as any} style={styles.addressCard}>
                <View style={styles.addressHeader}>
                  <View style={styles.labelRow}>
                    {getLabelIcon(item.label)}
                    <Text style={styles.addressLabel}>{item.label}</Text>
                    {item.isDefault && <Text style={styles.defaultTag}>Default</Text>}
                  </View>
                  
                  <View style={styles.actions}>
                    {!item.isDefault && (
                      <TouchableOpacity 
                        style={styles.actionBtn}
                        onPress={() => setDefaultAddress(item.id)}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.setDefaultText}>Set Default</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity 
                      style={styles.actionBtn}
                      onPress={() => deleteAddress(item.id)}
                      activeOpacity={0.7}
                    >
                      <Trash2 size={16} color={COLORS.error} />
                    </TouchableOpacity>
                  </View>
                </View>
                <Text style={styles.addressText}>
                  {item.line1}{item.line2 ? `, ${item.line2}` : ''}
                </Text>
                <Text style={styles.addressText}>
                  {item.city}, {item.state} - {item.pincode}
                </Text>
              </View>
            ))
          )}

          <TouchableOpacity 
            style={styles.addNewBtn}
            onPress={() => setIsAdding(true)}
            activeOpacity={0.8}
          >
            <Plus size={18} color={COLORS.white} />
            <Text style={styles.addNewText}>Add New Address</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 8,
  },
  addressCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  defaultTag: {
    fontSize: 9,
    backgroundColor: COLORS.deliveredBg,
    color: COLORS.deliveredText,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionBtn: {
    padding: 4,
  },
  setDefaultText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  addressText: {
    fontSize: 13,
    color: COLORS.muted,
    lineHeight: 18,
  },
  addNewBtn: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },
  addNewText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 6,
    marginTop: 10,
  },
  labelChips: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    color: COLORS.muted,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 14,
    color: COLORS.dark,
    backgroundColor: COLORS.background,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  col: {
    flex: 1,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    borderColor: COLORS.primary,
  },
  checkboxLabel: {
    fontSize: 13,
    color: COLORS.dark,
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  saveBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  cancelBtn: {
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelBtnText: {
    color: COLORS.muted,
    fontSize: 15,
    fontWeight: '500',
  },
});
export default AddressManagementScreen;
