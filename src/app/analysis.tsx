import { Stack } from 'expo-router';
import PlanScreen from '../components/plan/PlanScreen';

// Planım replaced Analiz (9 Dec 2026); the route keeps its name so existing links still open it.
export default function Analysis() {
  return <><Stack.Screen options={{ headerShown: false }} /><PlanScreen /></>;
}
