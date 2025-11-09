function PatientAppointments() {
  try {
    const [appointments, setAppointments] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [alert, setAlert] = React.useState(null);
    const [selectedTreatment, setSelectedTreatment] = React.useState(null);

    React.useEffect(() => {
      const user = requireRole(['patient']);
      if (!user) return;
      loadAppointments();
    }, []);

    const loadAppointments = async () => {
      const user = getCurrentUser();
      try {
        const res = await trickleListObjects('appointment', 1000);
        const myAppts = res.items.filter(a => a.objectData.patientId === user.id);
        const withDoctors = await Promise.all(myAppts.map(async (apt) => {
          const doctor = await trickleGetObject('doctor', apt.objectData.doctorId);
          return { ...apt, doctor };
        }));
        setAppointments(withDoctors);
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

    const handleCancel = async (apt) => {
      if (!confirm('Cancel this appointment?')) return;
      try {
        await trickleUpdateObject('appointment', apt.objectId, {
          ...apt.objectData,
          status: 'cancelled'
        });
        showAlert('Appointment cancelled', 'success');
        loadAppointments();
      } catch (error) {
        showAlert('Failed to cancel', 'error');
      }
    };

    const viewTreatment = async (apt) => {
      try {
        const treatments = await trickleListObjects('treatment', 1000);
        const treatment = treatments.items.find(t => t.objectData.appointmentId === apt.objectId);
        setSelectedTreatment({ appointment: apt, treatment });
      } catch (error) {
        showAlert('Failed to load treatment', 'error');
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <PatientHeader />
        {alert && <Alert {...alert} onClose={() => setAlert(null)} />}
        
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">My Appointments</h1>

          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No appointments yet</p>
              <a href="patient-book.html" className="btn-primary inline-block">
                Book Your First Appointment
              </a>
            </div>
          ) : (
            <div className="grid gap-4">
              {appointments.map(apt => (
                <div key={apt.objectId} className="bg-white p-6 rounded-lg shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">
                        Dr. {apt.doctor?.objectData.name}
                      </h3>
                      <p className="text-gray-600">{apt.doctor?.objectData.specialization}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {apt.objectData.date} at {apt.objectData.time}
                      </p>
                      {apt.objectData.notes && (
                        <p className="text-sm text-gray-600 mt-2">Notes: {apt.objectData.notes}</p>
                      )}
                    </div>
                    <div className="flex flex-col gap-2 items-end">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        apt.objectData.status === 'booked' ? 'bg-blue-100 text-blue-800' :
                        apt.objectData.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {apt.objectData.status}
                      </span>
                      {apt.objectData.status === 'booked' && (
                        <button onClick={() => handleCancel(apt)}
                          className="text-red-600 hover:text-red-800 text-sm">
                          Cancel
                        </button>
                      )}
                      {apt.objectData.status === 'completed' && (
                        <button onClick={() => viewTreatment(apt)}
                          className="text-blue-600 hover:text-blue-800 text-sm">
                          View Treatment
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedTreatment && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4">
                <h2 className="text-2xl font-bold mb-4">Treatment Details</h2>
                <div className="mb-4">
                  <p className="text-gray-600">
                    Doctor: Dr. {selectedTreatment.appointment.doctor?.objectData.name}
                  </p>
                  <p className="text-gray-600">
                    Date: {selectedTreatment.appointment.objectData.date}
                  </p>
                </div>
                {selectedTreatment.treatment ? (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Diagnosis</h3>
                      <p className="text-gray-700">{selectedTreatment.treatment.objectData.diagnosis}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Prescription</h3>
                      <p className="text-gray-700">{selectedTreatment.treatment.objectData.prescription}</p>
                    </div>
                    {selectedTreatment.treatment.objectData.notes && (
                      <div>
                        <h3 className="font-semibold mb-2">Notes</h3>
                        <p className="text-gray-700">{selectedTreatment.treatment.objectData.notes}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-500">No treatment details available</p>
                )}
                <button onClick={() => setSelectedTreatment(null)}
                  className="mt-6 bg-gray-200 px-6 py-2 rounded hover:bg-gray-300">
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('PatientAppointments error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PatientAppointments />);
