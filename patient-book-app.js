function PatientBook() {
  try {
    const [doctors, setDoctors] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [alert, setAlert] = React.useState(null);
    const [formData, setFormData] = React.useState({
      doctorId: '',
      date: '',
      time: '',
      notes: ''
    });

    React.useEffect(() => {
      const user = requireRole(['patient']);
      if (!user) return;
      loadDoctors();
    }, []);

    const loadDoctors = async () => {
      try {
        const res = await trickleListObjects('doctor', 1000);
        setDoctors(res.items.filter(d => d.objectData.status === 'active'));
      } catch (error) {
        console.error('Error loading doctors:', error);
      } finally {
        setLoading(false);
      }
    };

    const showAlert = (message, type = 'success') => {
      setAlert({ message, type });
      setTimeout(() => setAlert(null), 4000);
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      const user = getCurrentUser();

      try {
        const appointments = await trickleListObjects('appointment', 1000);
        const conflict = appointments.items.find(apt => 
          apt.objectData.doctorId === formData.doctorId &&
          apt.objectData.date === formData.date &&
          apt.objectData.time === formData.time &&
          apt.objectData.status === 'booked'
        );

        if (conflict) {
          showAlert('This time slot is already booked. Please choose another.', 'error');
          return;
        }

        await trickleCreateObject('appointment', {
          patientId: user.id,
          doctorId: formData.doctorId,
          date: formData.date,
          time: formData.time,
          notes: formData.notes,
          status: 'booked',
          createdAt: new Date().toISOString()
        });

        showAlert('Appointment booked successfully!', 'success');
        setTimeout(() => window.location.href = 'patient-appointments.html', 1500);
      } catch (error) {
        showAlert('Failed to book appointment', 'error');
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <PatientHeader />
        {alert && <Alert {...alert} onClose={() => setAlert(null)} />}
        
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Book an Appointment</h1>

          <div className="max-w-2xl bg-white p-8 rounded-lg shadow">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Select Doctor</label>
                <select value={formData.doctorId}
                  onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                  className="w-full px-4 py-3 border rounded-lg" required>
                  <option value="">Choose a doctor</option>
                  {doctors.map(d => (
                    <option key={d.objectId} value={d.objectId}>
                      Dr. {d.objectData.name} - {d.objectData.specialization}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Date</label>
                <input type="date" value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border rounded-lg" required />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Time</label>
                <select value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 border rounded-lg" required>
                  <option value="">Select time</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Notes (Optional)</label>
                <textarea value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border rounded-lg" rows="3"></textarea>
              </div>

              <button type="submit" className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg hover:opacity-90">
                Book Appointment
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PatientBook error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PatientBook />);