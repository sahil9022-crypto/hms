# Hospital Management System

A complete web-based Hospital Management System built with React and TailwindCSS.

## Features

### Admin Portal
- Dashboard with statistics (patients, doctors, appointments, departments)
- Manage doctors (add, edit, delete, blacklist)
- Manage patients (view, search, blacklist/activate)
- View and manage all appointments
- Search functionality for doctors and patients

### Doctor Portal
- View today's and upcoming appointments
- Complete appointments with diagnosis and prescriptions
- Cancel appointments
- View patient list and treatment history
- Track all completed treatments

### Patient Portal
- Browse departments and available doctors
- Book appointments with double-booking prevention
- View upcoming and past appointments
- View treatment history and prescriptions
- Cancel booked appointments

## Database Tables

The system uses Trickle Database with the following object types:
- **admin**: System administrators
- **doctor**: Doctor profiles with specialization and contact info
- **patient**: Patient records with personal information
- **department**: Hospital departments
- **appointment**: Appointment bookings with status tracking
- **treatment**: Treatment records linked to completed appointments

## Default Credentials

**Admin:**
- Username: `admin`
- Password: `Admin@123`

## Pages

- `index.html` - Login and patient registration
- `admin-dashboard.html` - Admin overview
- `admin-doctors.html` - Doctor management
- `admin-patients.html` - Patient management
- `admin-appointments.html` - All appointments view
- `doctor-dashboard.html` - Doctor's appointments
- `doctor-patients.html` - Doctor's patient list
- `patient-dashboard.html` - Patient overview
- `patient-book.html` - Book new appointment
- `patient-appointments.html` - Patient's appointments and treatment history

## Key Features

- Role-based authentication and access control
- Double-booking prevention
- Treatment records with diagnosis and prescriptions
- Search and filter capabilities
- Real-time status updates
- Responsive design with TailwindCSS

## Technical Stack

- React 18
- TailwindCSS
- Lucide Icons
- Trickle Database (browser-based database)