function AdminHeader() {
  try {
    const user = getCurrentUser();
    
    return (
      <header className="bg-white shadow-sm" data-name="admin-header" data-file="components/AdminHeader.js">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <a href="admin-dashboard.html" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-hospital text-xl text-white"></div>
                </div>
                <span className="text-xl font-bold text-gray-900">HMS Admin</span>
              </a>
              <nav className="hidden md:flex gap-4">
                <a href="admin-dashboard.html" className="text-gray-600 hover:text-[var(--primary-color)] transition-colors">Dashboard</a>
                <a href="admin-doctors.html" className="text-gray-600 hover:text-[var(--primary-color)] transition-colors">Doctors</a>
                <a href="admin-patients.html" className="text-gray-600 hover:text-[var(--primary-color)] transition-colors">Patients</a>
                <a href="admin-appointments.html" className="text-gray-600 hover:text-[var(--primary-color)] transition-colors">Appointments</a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium">{user?.name}</span>
              <button onClick={logout} className="text-red-600 hover:text-red-700">
                <div className="icon-log-out text-xl"></div>
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('AdminHeader error:', error);
    return null;
  }
}