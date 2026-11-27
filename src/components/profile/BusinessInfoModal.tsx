import {Modal, View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { X } from 'lucide-react-native';
import { Text } from '@/src/components/ui/Text';
import { TextField } from '@/src/components/ui/TextField';
import { colors } from '@/src/theme/tokens';
import { Button } from '@/src/components/ui/Button';

export function BusinessInfoModal({ visible, name, type, setName, setType, onClose, onSave }: {
  visible: boolean; name: string; type: string; setName: (value: string) => void; setType: (value: string) => void; onClose: () => void; onSave: () => void;
}) {
  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <View className="flex-1 justify-end bg-black/60"><View className="rounded-t-[28px]   bg-card px-5 pb-8 pt-5">
      <View className="mb-5 flex-row items-center justify-between"><Text variant="heading" className="text-[20px]">Business Information</Text><Pressable onPress={onClose} accessibilityLabel="Close" className="h-9 w-9 items-center justify-center rounded-full bg-elevated"><X size={18} color={colors.text}/></Pressable></View>
      <Text variant="muted" className="mb-1.5 text-[11px]">Business name</Text><TextField value={name} onChangeText={setName} placeholder="Business name" placeholderTextColor={colors.secondary} className="mb-4"/>
      <Text variant="muted" className="mb-1.5 text-[11px]">Business type</Text><TextField value={type} onChangeText={setType} placeholder="e.g. Boutique & Apparel" placeholderTextColor={colors.secondary}/>
      <Button onPress={onSave} className="mt-5"><Text variant="semibold" className="text-[15px]">Save Changes</Text></Button>
    </View></View>
  </Modal>;
}
