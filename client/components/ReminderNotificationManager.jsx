"use client";

import { useEffect } from "react";
import {
  requestNotificationPermission,
  showBrowserNotification
} from "@/lib/notifications";

export default function ReminderNotificationManager({ reminders = [] }) {
  useEffect(() => {
    requestNotificationPermission();
  }, []);

  useEffect(() => {
    const timers = [];

    reminders
      .filter((reminder) => !reminder.isCompleted)
      .forEach((reminder) => {
        const delay = new Date(reminder.reminderTime).getTime() - Date.now();

        if (delay > 0 && delay < 2147483647) {
          const timer = window.setTimeout(() => {
            showBrowserNotification(
              "Medicine Reminder",
              `${reminder.medicineName} (${reminder.dosage}) is due now.`
            );
          }, delay);

          timers.push(timer);
        }
      });

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [reminders]);

  return null;
}
