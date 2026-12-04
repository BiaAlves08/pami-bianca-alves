import { Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';

export function Button({ currency, variant = 'primary', isSelected, onPress }) {
  return (
    <TouchableOpacity style={[styles.button, isSelected && styles[variant]]} onPress={onPress}>
      <Text style={styles.buttonText}>{currency.code}</Text>
    </TouchableOpacity>
  );
}
