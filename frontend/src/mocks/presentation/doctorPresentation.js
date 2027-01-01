import { DOCTOR_SCHEDULES } from "../data/doctorSchedules.js";

export const DOCTOR_PRESENTATION = {
  "665f0c000000000000000001": {
    displayName: "Dr. Amelia Chen",
    rating: 4.8,
    profileImage: "images/doctor-amelia-chen.png",
  },
  "665f0c000000000000000002": {
    displayName: "Dr. Benjamin Cole",
    rating: 4.7,
    profileImage: "images/doctor-benjamin-cole.png",
  },
  "665f0c000000000000000003": {
    displayName: "Dr. Carla Reyes",
    rating: 4.5,
    profileImage: "images/doctor-carla-reyes.png",
  },
  "665f0c000000000000000004": {
    displayName: "Dr. Daniel Okafor",
    rating: 4.9,
    profileImage: "images/doctor-daniel-okafor.png",
  },
  "665f0c000000000000000005": {
    displayName: "Dr. Elena Petrova",
    rating: 4.6,
    profileImage: "images/doctor-elena-petrova.png",
  },
  "665f0c000000000000000006": {
    displayName: "Dr. Frank Miller",
    rating: 4.4,
    profileImage: "images/doctor-frank-miller.png",
  },
  "665f0c000000000000000007": {
    displayName: "Dr. Grace Liu",
    rating: 4.3,
    profileImage: "images/doctor-grace-liu.png",
  },
  "665f0c000000000000000008": {
    displayName: "Dr. Henry Walsh",
    rating: 4.1,
    profileImage: "images/doctor-henry-walsh.png",
  },
};

const DAY_LABELS = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun",
};

export function getDoctorAvailableDays(doctorProfileId) {
  return DOCTOR_SCHEDULES.filter(
    (schedule) => schedule.doctor_id === doctorProfileId && schedule.is_active,
  ).map((schedule) => DAY_LABELS[schedule.day_of_week]);
}
