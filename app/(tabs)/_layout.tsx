import { Tabs } from 'expo-router';
import { ArrowLeftRight, House, Landmark, Package, UserRound } from 'lucide-react-native';
import { AvenorTabBar } from '@/src/components/navigation/AvenorTabBar';
import { useLanguage } from '@/src/context/LanguageContext';

const tabItems = [
  { name: 'index', title: 'Home', icon: House },
  { name: 'transactions', title: 'Ledger', icon: ArrowLeftRight },
  { name: 'credit', title: 'Credit', icon: Landmark },
  { name: 'inventory', title: 'Inventory', icon: Package },
  { name: 'profile', title: 'Profile', icon: UserRound },
] as const;

export default function TabLayout() {
  const { t } = useLanguage();
  return (
    <Tabs
      tabBar={(props) => <AvenorTabBar {...props} />}
      screenOptions={{ headerShown: false, tabBarShowLabel: false }}
    >
      {tabItems.map(({ name, title, icon: Icon }) => (
        <Tabs.Screen key={name} name={name} options={{ title: t(title), tabBarIcon: ({ color, size }) => <Icon color={color} size={size} strokeWidth={1.8} /> }} />
      ))}
      <Tabs.Screen name="sales" options={{ href: null }} />
      <Tabs.Screen name="expenses" options={{ href: null }} />
    </Tabs>
  );
}
