function DoctorDashboard() {
  try {
    const [appointments, setAppointments] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [selectedAppt, setSelectedAppt] = React.useState(null);
    const [alert, setAlert] = React.useState(null);

    React.useEffect(() => {
      const user = requireRole(['doctor']);
      if (!user) return;
      loadAppointments();
    }, []);

    const loadAppointments = async () => {
      const user = getCurrentUser();
      try {
        const res = await trickleListObjects('appointment', 1000);
        const myAppts = res.items.filter(a => a.objectData.doctorId === user.id);
        const withPatients = await Promise.all(myAppts.map(async (apt) => {
          const patient = await trickleGetObject('patient', apt.objectData.patientId);
          return { ...apt, patient };
        }));
        setAppointments(withPatients);
      } catch (error) {
        console.error('Error loading appointments:', error);
      } finally {
        setLoading(false);
      }
    };

    const showAlert = (message, type = 'success') => {
      setAlert({ message, type });
      setTimeout(() => setAlert(null), 4000);
    };

    const handleCancel = async (appt) => {
      if (!confirm('Cancel this appointment?')) return;
      try {
        await trickleUpdateObject('appointment', appt.objectId, {
          ...appt.objectData,
          status: 'cancelled'
        });
        showAlert('Appointment cancelled', 'success');
        loadAppointments();
      } catch (error) {
        showAlert('Failed to cancel', 'error');
      }
    };

    const todayAppts = appointments.filter(a => {
      const today = new Date().toISOString().split('T')[0];
      return a.objectData.date === today && a.objectData.status === 'booked';
    });

    return (
      <div className="min-h-screen bg-gray-50">
        <DoctorHeader />
        {alert && <Alert {...alert} onClose={() => setAlert(null)} />}
        
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">My Dashboard</h1>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Today's Appointments</h2>
            {loading ? (
              <div className="text-center py-6">Loading...</div>
            ) : todayAppts.length === 0 ? (
              <p className="text-gray-500">No appointments for today</p>
            ) : (
              <div className="grid gap-4">
                {todayAppts.map(apt => (
                  <div key={apt.objectId} className="bg-white p-6 rounded-lg shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{apt.patient?.objectData.name}</h3>
                        <p className="text-gray-600">{apt.objectData.time}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setSelectedAppt(apt)}
                          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                          Complete
                        </button>
                        <button onClick={() => handleCancel(apt)}
                          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">All My Appointments</h2>
            <div className="grid gap-4">
              {appointments.map(apt => (
                <div key={apt.objectId} className="bg-white p-4 rounded-lg shadow">
                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium">{apt.patient?.objectData.name}</p>
                      <p className="text-sm text-gray-600">{apt.objectData.date} at {apt.objectData.time}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm h-fit ${
                      apt.objectData.status === 'booked' ? 'bg-blue-100 text-blue-800' :
                      apt.objectData.status === 'completed' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {apt.objectData.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {selectedAppt && (
          <TreatmentModal
            appointment={selectedAppt}
            onClose={() => setSelectedAppt(null)}
            onSuccess={() => { loadAppointments(); setSelectedAppt(null); showAlert('Appointment completed'); }}
            showAlert={showAlert}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('DoctorDashboard error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<DoctorDashboard />);
