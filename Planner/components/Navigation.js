function Navigation({ currentPage }) {
  try {
    const navItems = [
      { id: 'free-time', label: 'Temps Libres', icon: 'clock', page: 'free-time.html' },
      { id: 'subjects', label: 'Matières', icon: 'library', page: 'subjects.html' },
      { id: 'auto-planning', label: 'Planning Auto', icon: 'zap', page: 'auto-planning.html' },
      { id: 'pomodoro', label: 'Pomodoro', icon: 'timer', page: 'pomodoro.html' },
      { id: 'summary', label: 'Résumés IA', icon: 'sparkles', page: 'summary.html' },
      { id: 'coding', label: 'Coder', icon: 'code', page: 'coding.html' },
      { id: 'library', label: 'Bibliothèque', icon: 'book-open', page: 'library.html' },
      { id: 'history', label: 'Historique', icon: 'chart-bar', page: 'history.html' }
    ];

    const handleNavigate = (page) => {
      window.location.href = page;
    };

    return (
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50" style={{borderColor: 'var(--border-color)'}}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.location.href = 'index.html'}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600">
                <div className="icon-graduation-cap text-xl text-white"></div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Planner
              </span>
            </div>
            <div className="flex overflow-x-auto space-x-1 scrollbar-hide">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.page)}
                  className={`px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap text-sm ${
                    currentPage === item.id 
                      ? 'text-white shadow-md' 
                      : 'hover:bg-gray-100'
                  }`}
                  style={currentPage === item.id ? {backgroundColor: 'var(--primary-color)'} : {color: 'var(--text-secondary)'}}
                >
                  <div className="flex items-center space-x-2">
                    <div className={`icon-${item.icon} text-lg`}></div>
                    <span className="hidden lg:inline">{item.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navigation component error:', error);
    return null;
  }
}
