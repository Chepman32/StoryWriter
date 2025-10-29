/**
 * Local Notification Service
 */

import notifee, {
  AndroidImportance,
  TriggerType,
  TimestampTrigger,
  RepeatFrequency,
} from '@notifee/react-native';
import {Platform} from 'react-native';

class NotificationService {
  private channelId: string = 'storywriter-reminders';

  async initialize(): Promise<void> {
    if (Platform.OS === 'android') {
      await notifee.createChannel({
        id: this.channelId,
        name: 'Writing Reminders',
        importance: AndroidImportance.DEFAULT,
      });
    }
  }

  async requestPermission(): Promise<boolean> {
    const settings = await notifee.requestPermission();
    return settings.authorizationStatus >= 1;
  }

  async scheduleWritingReminder(
    title: string,
    body: string,
    hour: number,
    minute: number,
  ): Promise<string> {
    const date = new Date();
    date.setHours(hour, minute, 0, 0);

    // If the time has passed today, schedule for tomorrow
    if (date.getTime() < Date.now()) {
      date.setDate(date.getDate() + 1);
    }

    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: date.getTime(),
      repeatFrequency: RepeatFrequency.DAILY,
    };

    const notificationId = await notifee.createTriggerNotification(
      {
        title,
        body,
        android: {
          channelId: this.channelId,
          pressAction: {
            id: 'default',
          },
        },
        ios: {
          sound: 'default',
        },
      },
      trigger,
    );

    return notificationId;
  }

  async cancelNotification(notificationId: string): Promise<void> {
    await notifee.cancelNotification(notificationId);
  }

  async cancelAllNotifications(): Promise<void> {
    await notifee.cancelAllNotifications();
  }

  async getScheduledNotifications(): Promise<string[]> {
    const notifications = await notifee.getTriggerNotifications();
    return notifications.map(n => n.notification.id!);
  }
}

export const notificationService = new NotificationService();
