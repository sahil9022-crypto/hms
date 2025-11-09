function DoctorModal({ doctor, departments, onClose, onSuccess, showAlert }) {
  try {
    const [formData, setFormData] = React.useState({
      name: doctor?.objectData.name || '',
      email: doctor?.objectData.email || '',
      phone: doctor?.objectData.phone || '',
      specialization: doctor?.objectData.specialization || '',
      departmentId: doctor?.objectData.departmentId || '',
      password: '',
      status: doctor?.objectData.status || 'active'
    });
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);

      try {
        const username = formData.email.split('@')[0];
        const data = { ...formData };
        
        if (formData.password) {
          data.password = await hashPassword(formData.password);
        } else if (doctor) {
          data.password = doctor.objectData.password;
        } else {
          showAlert('Password is required', 'error');
          setLoading(false);
          return;
        }

        data.username = username;
        data.role = 'doctor';

        if (doctor) {
          await trickleUpdateObject('doctor', doctor.objectId, data);
        } else {
          await trickleCreateObject('doctor', { ...data, createdAt: new Date().toISOString() });
        }

        onSuccess();
      } catch (error) {
        showAlert('Failed to save doctor', 'error');
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <h2 className="text-2xl font-bold mb-6">{doctor ? 'Edit' : 'Add'} Doctor</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name" value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3" required />
            
            <input type="email" placeholder="Email" value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3" required />
            
            <input type="tel" placeholder="Phone" value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3" required />
            
            <input type="text" placeholder="Specialization" value={formData.specialization}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3" required />
            
            <select value={formData.departmentId}
              onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3" required>
              <option value="">Select Department</option>
              {departments.map(d => (
                <option key={d.objectId} value={d.objectId}>{d.objectData.name}</option>
              ))}
            </select>

            <input type="password" placeholder={doctor ? 'New Password (optional)' : 'Password'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-4" required={!doctor} />

            <div className="flex gap-3">
              <button type="submit" disabled={loading}
                className="flex-1 bg-[var(--primary-color)] text-white py-2 rounded hover:opacity-90">
                {loading ? 'Saving...' : 'Save'}
              </button>
              <button type="button" onClick={onClose}
                className="flex-1 bg-gray-200 py-2 rounded hover:bg-gray-300">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DoctorModal error:', error);
    return null;
  }
}