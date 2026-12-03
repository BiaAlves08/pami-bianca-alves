import { Text, TextInput, View } from 'react-native';
import { colors } from '../../styles/colors';
import { styles } from './styles';

export function Input({ label, value, onChangeText }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="0.00"
        placeholderTextColor={colors.textSecondary}
        keyboardType="numeric"
      />
    </View>
  );
}
