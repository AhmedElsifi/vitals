# Frontend Architecture

---

## 1. Frontend Folder Structure

```
frontend/src/
  ├── assets/           # Static
  │   ├── images/       # Hero-clinic.webp, avatars/
  │   ├── icons/        # vitals-mark.svg, specialty-icons/
  │   └── styles/       # index.css, tailwind-tokens.css
  │
  ├── components/       # Shared UI
  │   ├── ui/           # Button, Modal, DataTable, Badge
  │   ├── form/         # TextInput, SelectField, DatePicker
  │   ├── data/         # DataTable, EmptyState, Toast
  │   └── domain/       # AppointmentCard, StatusPill, AvailabilityGrid,
  │                     DoctorSummaryCard, UserTable
  │
  ├── features/         # Domain modules
  │   ├── auth/         # LoginForm, RegisterForm
  │   ├── appointments/ # BookingWizard, SlotPicker, CancelModal
  │   ├── doctors/      # DoctorDirectory, AvailabilityGrid, FilterBar
  │   ├── patients/     # PatientProfileForm, ConsultationHistory
  │   └── admin/        # UserTable, SpecialtyForm, DoctorApprovalList
  │
  ├── layouts/          # Route shells
  │   ├── PublicLayout.jsx      # TopNav + Footer + <Outlet />
  │   ├── AuthLayout.jsx        # Centered Card Shell
  │   ├── PatientLayout.jsx     # Patient Sidebar + Header
  │   ├── DoctorLayout.jsx      # Doctor Sidebar + Shift Status
  │   └── AdminLayout.jsx       # Admin Console Shell
  │
  ├── pages/            # Route views
  │   ├── public/       # HomePage, DoctorPage, DoctorProfilePage, Login, Register
  │   ├── patient/      # Dashboard, Appointments, BookAppointment, Settings
  │   ├── doctor/       # Dashboard, Appointments, Availability, Settings
  │   └── admin/        # Dashboard, Users, Doctors, Specialties, Appointments
  │
  ├── routes/           # Navigation
  │   ├── AppRouter.jsx         # Root route definitions
  │   ├── ProtectedRoute.jsx    # Auth session check
  │   ├── RoleGuard.jsx         # Role-based access gate
  │   └── routePaths.js         # Typed path constants
  │
  ├── hooks/            # Shared logic
  │   ├── useAuth.js          # Current user, role, logout
  │   ├── useDebounce.js      # Doctor search input delay
  │   ├── usePagination.js    # Table & directory paging
  │   └── useDisclosure.js    # Modal & drawer state
  │
  ├── services/         # API layer
  │   ├── apiClient.js        # Base HTTP client & interceptors
  │   ├── authService.js      # login, register, refresh
  │   ├── doctorService.js    # search, profile, availability
  │   ├── appointmentService.js # book, list, reschedule, cancel
  │   └── adminService.js     # users, specialties, metrics
  │
  ├── store/            # Redux Toolkit (planned)
  │   ├── index.js          # configureStore()
  │   ├── slices/authSlice.js     # user, token, role
  │   ├── slices/appointmentsSlice # cached bookings
  │   └── slices/uiSlice.js       # global toasts, sidebar
  │
  ├── utils/            # Pure helpers
  │   ├── dateFormatters.js   # slot & timezone formatting
  │   ├── validators.js       # form & phone validation
  │   ├── permissions.js      # role capability checks
  │   └── cn.js               # Tailwind class merger
  │
  └── constants/        # Static config
      ├── roles.js            # PATIENT, DOCTOR, ADMIN
      ├── appointmentStatus.js # PENDING, CONFIRMED, CANCELLED
      ├── specialties.js      # Cardiology, Pediatrics, etc.
      └── apiEndpoints.js     # Centralized REST paths
```

| Directory | Purpose |
|---|---|
| `assets/` | Static files: images, icons, styles. |
| `components/` | Reusable UI: generic, form, data, domain. |
| `features/` | Domain modules: auth, appointments, doctors, patients, admin. |
| `layouts/` | Route shells with sidebar/topnav/footer and `<Outlet />` nesting. |
| `pages/` | Route views, one component per route. |
| `routes/` | Route tree, auth guard, role gate, path constants. |
| `hooks/` | Shared hooks: auth, debounce, pagination, disclosure. |
| `services/` | API wrappers per domain. |
| `store/` | Redux store config and slices. |
| `utils/` | Pure helpers. |
| `constants/` | Static config and endpoint paths. |

---

## 2. Naming Conventions

| Asset | Rule |
|---|---|
| **Components** | PascalCase file name: `Button.jsx`, `DataTable.jsx`, `AppointmentCard.jsx`. |
| **Hooks** | `use` prefix + camelCase: `useAuth.js`, `useDebounce.js`. |
| **Services** | Lowercase descriptive name ending in `Service.js`: `authService.js`, `doctorService.js`. |
| **Utilities** | Lowercase descriptive name ending in `.js`: `dateFormatters.js`, `validators.js`, `permissions.js`, `cn.js`. |
| **Constants** | Lowercase descriptive name ending in `.js`: `roles.js`, `appointmentStatus.js`, `specialties.js`, `apiEndpoints.js`. |
| **Folders** | Lowercase, plural where appropriate: `assets/`, `components/`, `features/`, `layouts/`, `pages/`, `routes/`, `hooks/`, `services/`, `store/`, `utils/`, `constants/`. |
| **Route paths** | Lowercase with hyphens in `routePaths.js`; single source of truth for URL strings. |
| **Gitkeep** | `.gitkeep` in every empty directory so git tracks it; removed once the directory holds real files. |

---

## 3. Routing Architecture

- `AppRouter.jsx` holds the root route tree.
- Public routes render under `PublicLayout`.
- Protected routes wrap in `ProtectedRoute`, which checks `useAuth()` and redirects to `/login` when unauthenticated.
- After auth, `RoleGuard` narrows access by role (`PATIENT`, `DOCTOR`, `ADMIN`): it takes the allowed role and children and renders nothing when the user's role doesn't match.

### Public routes

| Path | Component | Layout |
|---|---|---|
| `/` | `HomePage` | `PublicLayout` |
| `/doctor/:id` | `DoctorPage` | `PublicLayout` |
| `/doctor/:id/profile` | `DoctorProfilePage` | `PublicLayout` |
| `/login` | `Login` | `AuthLayout` |
| `/register` | `Register` | `AuthLayout` |

### Protected routes (by role)

| Path | Component(s) | Required role |
|---|---|---|
| `/patient/*` | Patient pages | `PATIENT` |
| `/doctor/*` | Doctor pages | `DOCTOR` |
| `/admin/*` | Admin pages | `ADMIN` |

### Route path constants

`routePaths.js` exports the URL strings (`/`, `/login`, `/register`, `/patient`, `/doctor`, `/admin`, plus nested paths). `AppRouter` and all page components import from it instead of hardcoding paths.

---

## 4. Layout Architecture

| Layout | When used | Contents |
|---|---|---|
| **PublicLayout** | Unauthenticated pages: home, doctor listing, login/register. | TopNav + Footer + `<Outlet />` |
| **AuthLayout** | Auth forms only. | Centered card shell + `<Outlet />` |
| **PatientLayout** | `/patient/*` routes. | Patient sidebar + header + `<Outlet />` |
| **DoctorLayout** | `/doctor/*` routes. | Doctor sidebar + shift status + header + `<Outlet />` |
| **AdminLayout** | `/admin/*` routes. | Admin console shell + `<Outlet />` |

- `PublicLayout` is the root for all public routes.
- After auth, routes switch to the role-specific layout: `PatientLayout` for `/patient/*`, `DoctorLayout` for `/doctor/*`, `AdminLayout` for `/admin/*`.
- Each layout nests the page component through `<Outlet />` from `react-router-dom`.

---

## 5. Mock Data Strategy

### Location

Mock data sits alongside the feature that uses it, under `frontend/src/features/<feature>/mockData.js`. Global mock data (role enums, specialty lists) lives in `frontend/src/constants/`.

### Organization

Per-feature mock files: `auth/mockData.js`, `appointments/mockData.js`, `doctors/mockData.js`, `patients/mockData.js`, `admin/mockData.js`. A feature may contain multiple data files; each file exports an object or array matching the API response shape.

### Replacing mock data with real API calls

Service functions currently return mock data. Once the backend is ready, swap each mock import for an `apiClient` call inside the service; keep the service function signatures unchanged so hooks and pages keep working. Remove the `mockData.js` files once every service points at the API.

---

## 6. Frontend Services

| Service | Responsibility | Replaced by |
|---|---|---|
| **apiClient.js** | Base HTTP client with interceptors and auth headers. | Never replaced; all services depend on it. |
| **authService.js** | `login`, `register`, `refresh`, `logout`. Token in localStorage, Redux state updated. | `POST /auth/login`, `POST /auth/register`, `POST /auth/refresh`, `POST /auth/logout`. |
| **doctorService.js** | `search`, `getProfile`, `getAvailability`, `getDetails`. | `apiClient.get('/doctors')`, `apiClient.get('/doctors/{id}')`, `apiClient.get('/doctors/{id}/availability')`. |
| **appointmentService.js** | `book`, `list`, `reschedule`, `cancel`. | `apiClient.post('/appointments')`, `apiClient.get('/appointments')`, `apiClient.patch('/appointments/{id}')`, `apiClient.delete('/appointments/{id}')`. |
| **adminService.js** | `listUsers`, `createUser`, `updateSpecialty`, `getMetrics`. | `apiClient.get('/admin/users')`, `apiClient.post('/admin/users')`, and the remaining admin endpoints. |

Data flow: page component → hook → service → `apiClient` → store or component.