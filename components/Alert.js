function Alert({ message, type = 'success', onClose }) {
  try {
    const colors = {
      success: 'bg-green-50 border-green-200 text-green-800',
      error: 'bg-red-50 border-red-200 text-red-800',
      warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      info: 'bg-blue-50 border-blue-200 text-blue-800'
    };

    const icons = {
      success: 'check-circle',
      error: 'x-circle',
      warning: 'alert-triangle',
      info: 'info'
    };

    return (
      <div className="fixed top-4 right-4 z-50 animate-slide-in" data-name="alert" data-file="components/Alert.js">
        <div className={`${colors[type]} border rounded-lg p-4 shadow-lg flex items-start gap-3 max-w-md`}>
          <div className={`icon-${icons[type]} text-xl`}></div>
          <p className="flex-1">{message}</p>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <div className="icon-x text-lg"></div>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Alert component error:', error);
    return null;
  }
}