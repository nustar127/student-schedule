import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import ScheduleScreen from "./screens/ScheduleScreen";
import LessonDetailsScreen from "./screens/LessonDetailsScreen";

export type RootStackParamList = {
  Login: undefined;
  Schedule: undefined;
  LessonDetails: {
    lesson: {
      id: string;
      title: string;
      type: string;
      time: string;
      room: string;
      teacher: string;
    };
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Schedule" component={ScheduleScreen} />
        <Stack.Screen name="LessonDetails" component={LessonDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
