/**
 * Date Utility Functions
 */

import {format, formatDistanceToNow, isToday, isYesterday, isThisWeek, isThisYear} from 'date-fns';

export const formatDate = (timestamp: number, formatString: string = 'MMM d, yyyy'): string => {
  return format(timestamp, formatString);
};

export const formatDateTime = (timestamp: number): string => {
  return format(timestamp, 'MMM d, yyyy h:mm a');
};

export const formatTime = (timestamp: number): string => {
  return format(timestamp, 'h:mm a');
};

export const formatRelativeTime = (timestamp: number): string => {
  const date = new Date(timestamp);

  if (isToday(date)) {
    return `Today at ${formatTime(timestamp)}`;
  }

  if (isYesterday(date)) {
    return `Yesterday at ${formatTime(timestamp)}`;
  }

  if (isThisWeek(date)) {
    return format(date, 'EEEE') + ` at ${formatTime(timestamp)}`;
  }

  if (isThisYear(date)) {
    return format(date, 'MMM d') + ` at ${formatTime(timestamp)}`;
  }

  return format(date, 'MMM d, yyyy');
};

export const formatRelativeTimeShort = (timestamp: number): string => {
  return formatDistanceToNow(timestamp, {addSuffix: true});
};

export const getDayOfWeek = (timestamp: number): string => {
  return format(timestamp, 'EEEE');
};

export const getMonthName = (timestamp: number): string => {
  return format(timestamp, 'MMMM');
};

export const isRecent = (timestamp: number, hoursAgo: number = 24): boolean => {
  const now = Date.now();
  const diff = now - timestamp;
  const hours = diff / (1000 * 60 * 60);
  return hours <= hoursAgo;
};

export const getStartOfDay = (timestamp: number = Date.now()): number => {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
};

export const getEndOfDay = (timestamp: number = Date.now()): number => {
  const date = new Date(timestamp);
  date.setHours(23, 59, 59, 999);
  return date.getTime();
};

export const getStartOfWeek = (timestamp: number = Date.now()): number => {
  const date = new Date(timestamp);
  const day = date.getDay();
  const diff = date.getDate() - day;
  date.setDate(diff);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
};

export const getStartOfMonth = (timestamp: number = Date.now()): number => {
  const date = new Date(timestamp);
  date.setDate(1);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
};

export const getStartOfYear = (timestamp: number = Date.now()): number => {
  const date = new Date(timestamp);
  date.setMonth(0, 1);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
};

export const daysBetween = (start: number, end: number): number => {
  const diff = Math.abs(end - start);
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

export const addDays = (timestamp: number, days: number): number => {
  const date = new Date(timestamp);
  date.setDate(date.getDate() + days);
  return date.getTime();
};

export const addHours = (timestamp: number, hours: number): number => {
  return timestamp + hours * 60 * 60 * 1000;
};

export const addMinutes = (timestamp: number, minutes: number): number => {
  return timestamp + minutes * 60 * 1000;
};
