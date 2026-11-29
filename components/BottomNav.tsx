import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Svg, Path } from 'react-native-svg';

type BottomNavProps = {
  activeTab: 'schedule' | 'subjects' | 'notes' | 'profile';
  onSchedulePress: () => void;
  onSubjectsPress: () => void;
  onNotesPress: () => void;
  onProfilePress: () => void;
};

export default function BottomNav({
  activeTab,
  onSchedulePress,
  onSubjectsPress,
  onNotesPress,
  onProfilePress,
}: BottomNavProps) {
  return (
    <View style={styles.bottomNav}>
      <Pressable style={styles.navItem} onPress={onSchedulePress}>
        <Svg width={18} height={20} viewBox="0 0 18 20" fill="none">
          <Path
            d="M2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V4C0 3.45 0.195833 2.97917 0.5875 2.5875C0.979167 2.19583 1.45 2 2 2H3V0H5V2H13V0H15V2H16C16.55 2 17.0208 2.19583 17.4125 2.5875C17.8042 2.97917 18 3.45 18 4V18C18 18.55 17.8042 19.0208 17.4125 19.4125C17.0208 19.8042 16.55 20 16 20H2V20M2 18H16V8H2V18M2 6H16V4H2V6"
            fill={activeTab === 'schedule' ? '#224BDD' : '#747687'}
          />
        </Svg>

        <Text
          style={[
            styles.navText,
            activeTab === 'schedule' && styles.navTextActive,
          ]}
        >
          Расписание
        </Text>
      </Pressable>

      <Pressable style={styles.navItem} onPress={onSubjectsPress}>
        <Svg width={22} height={16} viewBox="0 0 22 16" fill="none">
          <Path
            d="M11 16C10.2 15.3667 9.33333 14.875 8.4 14.525C7.46667 14.175 6.5 14 5.5 14C4.8 14 4.1125 14.0917 3.4375 14.275C2.7625 14.4583 2.11667 14.7167 1.5 15.05C1.15 15.2333 0.8125 15.225 0.4875 15.025C0.1625 14.825 0 14.5333 0 14.15V2.1C0 1.91667 0.0458333 1.74167 0.1375 1.575C0.229167 1.40833 0.366667 1.28333 0.55 1.2C1.31667 0.8 2.11667 0.5 2.95 0.3C3.78333 0.1 4.63333 0 5.5 0C6.46667 0 7.4125 0.125 8.3375 0.375C9.2625 0.625 10.15 1 11 1.5V16M12 16V1.5C12.85 1 13.7375 0.625 14.6625 0.375C15.5875 0.125 16.5333 0 17.5 0C18.3667 0 19.2167 0.1 20.05 0.3C20.8833 0.5 21.6833 0.8 22.45 1.2C22.6333 1.28333 22.7708 1.40833 22.8625 1.575C22.9542 1.74167 23 1.91667 23 2.1V14.15C23 14.5333 22.8375 14.825 22.5125 15.025C22.1875 15.225 21.85 15.2333 21.5 15.05C20.8833 14.7167 20.2375 14.4583 19.5625 14.275C18.8875 14.0917 18.2 14 17.5 14C16.5 14 15.5333 14.175 14.6 14.525C13.6667 14.875 12.8 15.3667 12 16"
            fill={activeTab === 'subjects' ? '#224BDD' : '#747687'}
          />
        </Svg>

        <Text
          style={[
            styles.navText,
            activeTab === 'subjects' && styles.navTextActive,
          ]}
        >
          Предметы
        </Text>
      </Pressable>

      <Pressable style={styles.navItem} onPress={onNotesPress}>
        <Svg width={18} height={16} viewBox="0 0 18 16" fill="none">
          <Path
            d="M0 10V8H7V10H0M0 6V4H11V6H0M0 2V0H11V2H0M9 16V12.925L14.525 7.425C14.675 7.275 14.8417 7.16667 15.025 7.1C15.2083 7.03333 15.3917 7 15.575 7C15.775 7 15.9667 7.0375 16.15 7.1125C16.3333 7.1875 16.5 7.3 16.65 7.45L17.575 8.375C17.7083 8.525 17.8125 8.69167 17.8875 8.875C17.9625 9.05833 18 9.24167 18 9.425C18 9.60833 17.9667 9.79583 17.9 9.9875C17.8333 10.1792 17.725 10.35 17.575 10.5L12.075 16H9"
            fill={activeTab === 'notes' ? '#224BDD' : '#747687'}
          />
        </Svg>

        <Text
          style={[
            styles.navText,
            activeTab === 'notes' && styles.navTextActive,
          ]}
        >
          Заметки
        </Text>
      </Pressable>

      <Pressable style={styles.navItem} onPress={onProfilePress}>
        <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
          <Path
            d="M3.85 15.1C4.7 14.45 5.65 13.9375 6.7 13.5625C7.75 13.1875 8.85 13 10 13C11.15 13 12.25 13.1875 13.3 13.5625C14.35 13.9375 15.3 14.45 16.15 15.1C16.7333 14.4167 17.1875 13.6417 17.5125 12.775C17.8375 11.9083 18 10.9833 18 10C18 7.78333 17.2208 5.89583 15.6625 4.3375C14.1042 2.77917 12.2167 2 10 2C7.78333 2 5.89583 2.77917 4.3375 4.3375C2.77917 5.89583 2 7.78333 2 10C2 10.9833 2.1625 11.9083 2.4875 12.775C2.8125 13.6417 3.26667 14.4167 3.85 15.1M10 11C9.01667 11 8.1875 10.6625 7.5125 9.9875C6.8375 9.3125 6.5 8.48333 6.5 7.5C6.5 6.51667 6.8375 5.6875 7.5125 5.0125C8.1875 4.3375 9.01667 4 10 4C10.9833 4 11.8125 4.3375 12.4875 5.0125C13.1625 5.6875 13.5 6.51667 13.5 7.5C13.5 8.48333 13.1625 9.3125 12.4875 9.9875C11.8125 10.6625 10.9833 11 10 11M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 17.075 14 16.5C13.2833 15.6458 12.5 15.3875 10 15C9.11667 15 8.28333 15.1292 7.5 15.3875C6.71667 15.6458 6 16.0167 5.35 16.5C6 16.9833 6.71667 17.3542 7.5 17.6125C8.28333 17.8708 9.11667 18 10 18"
            fill={activeTab === 'profile' ? '#224BDD' : '#747687'}
          />
        </Svg>

        <Text
          style={[
            styles.navText,
            activeTab === 'profile' && styles.navTextActive,
          ]}
        >
          Профиль
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    height: 76,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E8E8EE',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  navText: {
    fontSize: 11,
    color: '#747687',
    marginTop: 5,
  },

  navTextActive: {
    color: '#224BDD',
    fontWeight: '600',
  },
});