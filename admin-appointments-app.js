function AdminAppointments() {
  try {
    const [appointments, setAppointments] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [filter, setFilter] = React.useState('all');

    React.useEffect(() => {
      const user = requireRole(['admin']);
      if (!user) return;
      loadAppointments();
    }, []);

    const loadAppointments = async () => {
      try {
        const res = await trickleListObjects('appointment', 1000);
        const appts = await Promise.all(res.items.map(async (apt) => {
          const [patient, doctor] = await Promise.all([
            trickleGetObject('patient', apt.objectData.patientId),
            trickleGetObject('doctor', apt.objectData.doctorId)
          ]);
          return { ...apt, patient, doctor };
        }));
        setAppointments(appts);
      } catch (error) {
        console.error('Error loading appointments:', error);
      } finally {
        setLoading(false);
      }
    };

    const filteredAppts = appointments.filter(apt => {
      if (filter === 'all') return true;
      return apt.objectData.status === filter;
    });

    return (
      <div className="min-h-screen bg-gray-50">
        <AdminHeader />
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">All Appointments</h1>

          <div className="mb-6 flex gap-3">
            {['all', 'booked', 'completed', 'cancelled'].map(status => (
              <button key={status} onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg ${
                  filter === status 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'bg-white text-gray-700'
                }`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : (
            <div className="grid gap-4">
              {filteredAppts.map(apt => (
                <div key={apt.objectId} className="bg-white p-6 rounded-lg shadow">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">
                        Patient: {apt.patient?.objectData.name}
                      </h3>
                      <p className="text-gray-600">Doctor: Dr. {apt.doctor?.objectData.name}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {apt.objectData.date} at {apt.objectData.time}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm h-fit ${
                      apt.objectData.status === 'booked' ? 'bg-blue-100 text-blue-800' :
                      apt.objectData.status === 'completed' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {apt.objectData.status}
                    </span>
                  </div>
                  {apt.objectData.notes && (
                    <p className="mt-4 text-sm text-gray-600">Notes: {apt.objectData.notes}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminAppointments error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminAppointments />);