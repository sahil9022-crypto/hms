class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">Please refresh the page to continue.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [view, setView] = React.useState('login');
    const [alert, setAlert] = React.useState(null);

    React.useEffect(() => {
      initializeDatabase();
    }, []);

    const showAlert = (message, type = 'success') => {
      setAlert({ message, type });
      setTimeout(() => setAlert(null), 4000);
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" data-name="app" data-file="app.js">
        {alert && <Alert message={alert.message} type={alert.type} onClose={() => setAlert(null)} />}
        
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-lg">
                <div className="icon-hospital text-3xl text-[var(--primary-color)]"></div>
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Hospital Management System</h1>
            <p className="text-gray-600">Efficient healthcare management for everyone</p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex mb-6 border-b">
                <button
                  onClick={() => setView('login')}
                  className={`flex-1 py-3 font-medium transition-colors ${
                    view === 'login'
                      ? 'text-[var(--primary-color)] border-b-2 border-[var(--primary-color)]'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setView('register')}
                  className={`flex-1 py-3 font-medium transition-colors ${
                    view === 'register'
                      ? 'text-[var(--primary-color)] border-b-2 border-[var(--primary-color)]'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Register as Patient
                </button>
              </div>

              {view === 'login' ? (
                <LoginForm showAlert={showAlert} />
              ) : (
                <RegisterForm showAlert={showAlert} onSuccess={() => setView('login')} />
              )}
            </div>

            <div className="mt-6 text-center text-sm text-gray-600">
              <p>Demo Admin Credentials:</p>
              <p className="font-mono bg-gray-100 p-2 rounded mt-2">
                Username: admin | Password: Admin@123
              </p>
            </div>
          </div>
        </div>

        <footer className="text-center py-6 text-gray-600 text-sm">
          <p>&copy; 2025 Hospital Management System. All rights reserved.</p>
        </footer>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);