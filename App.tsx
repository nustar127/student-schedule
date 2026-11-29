import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import ScheduleScreen from "./screens/ScheduleScreen";
import LessonDetailsScreen from "./screens/LessonDetailsScreen";
import { AuthProvider } from "./contexts/AuthContext";
import ProfileScreen from "./screens/ProfileScreen";
import NotesScreen from "./screens/NotesScreen";

export type RootStackParamList = {
  Login: undefined;
  Schedule: undefined;
  LessonDetails: {
    id: number;
  };
  Profile: undefined;
  Notes: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Schedule" component={ScheduleScreen} />
          <Stack.Screen name="LessonDetails" component={LessonDetailsScreen} />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{ title: "Профиль" }}
          />
          <Stack.Screen name="Notes" component={NotesScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
