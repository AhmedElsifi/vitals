# Vitals Mock Data

Static, deterministic mock data for the frontend while the backend is being built. Every database-shaped record mirrors the Vitals ERD exactly: same collection names, same field names, `_id` ObjectIds, and foreign keys instead of embedded documents.

## Structure

```
frontend/src/mocks/
  ├── data/
  │   ├── users.js                         # USERS
  │   ├── patientProfiles.js               # PATIENT_PROFILES
  │   ├── doctorProfiles.js                # DOCTOR_PROFILES
  │   ├── specialties.js                   # SPECIALTIES
  │   ├── doctorSchedules.js               # DOCTOR_SCHEDULES
  │   ├── doctorAvailabilityExceptions.js  # DOCTOR_AVAILABILITY_EXCEPTIONS
  │   ├── appointments.js                  # APPOINTMENTS
  │   └── notifications.js                 # NOTIFICATIONS
  ├── presentation/
  │   ├── doctorPresentation.js            # UI-only doctor presentation data
  │   └── patientPresentation.js           # UI-only patient presentation data
  ├── index.js
  └── README.md
```

## Database-shaped collections

Each record contains only the fields defined in the ERD for its collection. Dates/timestamps are ISO-8601 strings and IDs are deterministic 24-character MongoDB ObjectId-style hex strings.

- `USERS` (`data/users.js`): `_id`, `name`, `email`, `password_hash`, `phone`, `role`, `email_verified`, `account_status`, `created_at`, `updated_at`.
- `PATIENT_PROFILES` (`data/patientProfiles.js`): `_id`, `user_id`, `date_of_birth`, `gender`, `created_at`, `updated_at`.
- `DOCTOR_PROFILES` (`data/doctorProfiles.js`): `_id`, `user_id`, `specialty_id`, `license_number`, `bio`, `consultation_fee`, `approval_status`, `experience`, `location`, `visit_duration`, `created_at`, `updated_at`.
- `SPECIALTIES` (`data/specialties.js`): `_id`, `name`, `description`, `is_active`, `created_at`, `updated_at`.
- `DOCTOR_SCHEDULES` (`data/doctorSchedules.js`): `_id`, `doctor_id`, `day_of_week`, `start_time`, `end_time`, `is_active`, `created_at`, `updated_at`.
- `DOCTOR_AVAILABILITY_EXCEPTIONS` (`data/doctorAvailabilityExceptions.js`): `_id`, `doctor_id`, `date`, `start_time`, `end_time`, `reason`, `is_available`, `created_at`.
- `APPOINTMENTS` (`data/appointments.js`): `_id`, `patient_id`, `doctor_id`, `start_time`, `end_time`, `status`, `notes`, `created_at`, `updated_at`.
- `NOTIFICATIONS` (`data/notifications.js`): `_id`, `user_id`, `type`, `message`, `is_read`, `created_at`.

## Relationships and constraints

- 6 patient users (`USERS` role `patient`) each have exactly one `PATIENT_PROFILES` record (`user_id` is unique).
- 8 doctor users (`USERS` role `doctor`) each have exactly one `DOCTOR_PROFILES` record (`user_id` is unique); 2 admin users have no profile record.
- Every `DOCTOR_PROFILES.specialty_id` references an existing `SPECIALTIES._id`.
- `license_number` is unique across doctor profiles; `USERS.email` is unique across users (the only unique fields not otherwise constrained by ObjectId references).
- Every `DOCTOR_SCHEDULES.doctor_id` and `DOCTOR_AVAILABILITY_EXCEPTIONS.doctor_id` references an existing `DOCTOR_PROFILES._id`.
- Every `APPOINTMENTS.patient_id` references an existing `PATIENT_PROFILES._id`, and every `APPOINTMENTS.doctor_id` references an existing `DOCTOR_PROFILES._id`.
- Every `NOTIFICATIONS.user_id` references an existing `USERS._id`.
- Canonical database values are lowercase tokens: `role` (`patient`, `doctor`, `admin`), `account_status` (`active`, `suspended`, `pending`), `approval_status` (`approved`, `pending`), `gender` (`female`, `male`), `day_of_week` (`monday` ... `sunday`), appointment `status` (`pending`, `confirmed`, `completed`, `cancelled`), and notification `type` (`appointment_confirmed`, `appointment_pending`, `appointment_cancelled`, `new_appointment`, `admin_report`).
- Appointments fall only on days covered by the doctor's active `DOCTOR_SCHEDULES`, never during a same-day unavailable `DOCTOR_AVAILABILITY_EXCEPTIONS`, and `end_time` equals `start_time` plus the doctor's `visit_duration`.
- Doctor `Henry Walsh` is pending approval, so he intentionally has no schedules or appointments.

## Presentation-only data

These properties are not part of the ERD and never appear inside the database-shaped records:

- `DOCTOR_PRESENTATION`: `displayName` (formatted with title), `rating`, `profileImage`.
- `PATIENT_PRESENTATION`: `displayName`, `address`, `insurance`, `profileImage`.
- `getDoctorAvailableDays(doctorProfileId)` derives display labels (`Mon`, `Tue`, ...) from `DOCTOR_SCHEDULES`; availability is not stored on the doctor profile.

Presentation maps are keyed by the corresponding `DOCTOR_PROFILES._id` or `PATIENT_PROFILES._id`.

## Import

```js
import {
  USERS,
  PATIENT_PROFILES,
  DOCTOR_PROFILES,
  SPECIALTIES,
  DOCTOR_SCHEDULES,
  DOCTOR_AVAILABILITY_EXCEPTIONS,
  APPOINTMENTS,
  NOTIFICATIONS,
  DOCTOR_PRESENTATION,
  PATIENT_PRESENTATION,
  getDoctorAvailableDays,
} from "../mocks";

const user = USERS.find((u) => u.email === "sarah.jenkins@email.com");
const patientProfile = PATIENT_PROFILES.find((p) => p.user_id === user._id);
const doctor = DOCTOR_PROFILES.find((d) => d._id === "665f0c000000000000000001");
const doctorUi = DOCTOR_PRESENTATION[doctor._id];
const days = getDoctorAvailableDays(doctor._id);
const appointment = APPOINTMENTS.find(
  (a) => a.patient_id === patientProfile._id && a.doctor_id === doctor._id,
);
```
