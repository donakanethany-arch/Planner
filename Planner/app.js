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
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Une erreur est survenue</h1>
            <p className="text-gray-600 mb-4">Désolé, quelque chose s'est mal passé.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Recharger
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
    return (
      <div className="min-h-screen" data-name="app" data-file="app.js">
        <Navigation currentPage="home" />
        
        {/* Hero Section with Gradient */}
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20"></div>
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
                Organisez vos études avec intelligence
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-indigo-100">
                Combinez la méthode Pomodoro et la révision espacée pour maximiser votre apprentissage
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={() => window.location.href = 'planning.html'} 
                  className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all transform hover:scale-105 shadow-xl">
                  Commencer maintenant
                </button>
                <button onClick={() => window.location.href = 'subjects.html'} 
                  className="px-8 py-4 bg-indigo-500/30 backdrop-blur-sm border-2 border-white rounded-xl font-bold text-lg hover:bg-indigo-500/50 transition-all">
                  Découvrir les fonctionnalités
                </button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent"></div>
        </div>

        {/* Features Section */}
        <div className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
              Pourquoi Planner ?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon="calendar"
                title="Planning intelligent"
                description="Visualisez et organisez votre semaine avec une vue claire et intuitive"
                gradient="from-blue-500 to-cyan-500"
                link="planning.html"
              />
              <FeatureCard
                icon="book-open"
                title="Gestion des cours"
                description="Ajoutez vos cours et activités pour une organisation optimale"
                gradient="from-purple-500 to-pink-500"
                link="courses.html"
              />
              <FeatureCard
                icon="library"
                title="Matières & Priorités"
                description="Organisez vos sujets d'étude par priorité et temps estimé"
                gradient="from-orange-500 to-red-500"
                link="subjects.html"
              />
              <FeatureCard
                icon="timer"
                title="Timer Pomodoro"
                description="Sessions d'étude optimisées avec la technique Pomodoro"
                gradient="from-green-500 to-emerald-500"
                link="pomodoro.html"
              />
            </div>
          </div>
        </div>

        {/* Resources Section */}
        <div className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
                Ressources d'apprentissage
              </h2>
              <p className="text-center text-xl text-gray-600 mb-12">
                Accédez à une bibliothèque de cours et documents PDF pour enrichir vos révisions
              </p>
              <div onClick={() => window.location.href = 'library.html'}
                className="relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 cursor-pointer bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-1">
                <div className="bg-white rounded-xl p-8 md:p-12">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-24 h-24 rounded-2xl flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg">
                      <div className="icon-book-open text-5xl text-white"></div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        Bibliothèque de cours
                      </h3>
                      <p className="text-gray-600 text-lg mb-4">
                        Téléchargez et consultez des PDF de cours, exercices et ressources pédagogiques organisés par matière
                      </p>
                      <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium">PDF Cours</span>
                        <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium">Exercices</span>
                        <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-lg text-sm font-medium">Fiches révision</span>
                      </div>
                    </div>
                    <div className="icon-arrow-right text-3xl text-indigo-600"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <StatCard icon="brain" number="SM-2" label="Algorithme de révision espacée" />
              <StatCard icon="zap" number="3" label="Durées de sessions Pomodoro" />
              <StatCard icon="chart-bar" label="Statistiques détaillées" link="history.html" />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Prêt à booster votre productivité ?</h2>
            <p className="text-xl mb-8 text-indigo-100">Commencez dès maintenant et transformez votre façon d'étudier</p>
            <button onClick={() => window.location.href = 'planning.html'} 
              className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all transform hover:scale-105 shadow-xl">
              Démarrer gratuitement
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-8">
          <div className="container mx-auto px-4 text-center">
            <p>© 2025 Planner. Organisez vos études efficacement.</p>
          </div>
        </footer>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

function FeatureCard({ icon, title, description, gradient, link }) {
  return (
    <div onClick={() => window.location.href = link}
      className="card hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
      data-name="feature-card" data-file="app.js">
      <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${gradient}`}>
        <div className={`icon-${icon} text-3xl text-white`}></div>
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function StatCard({ icon, number, label, link }) {
  const content = (
    <div className="card text-center hover:shadow-xl transition-all" data-name="stat-card" data-file="app.js">
      {icon && (
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto bg-gradient-to-br from-indigo-500 to-purple-500">
          <div className={`icon-${icon} text-3xl text-white`}></div>
        </div>
      )}
      {number && <div className="text-4xl font-bold text-indigo-600 mb-2">{number}</div>}
      <p className="text-gray-600 font-medium">{label}</p>
    </div>
  );

  if (link) {
    return <div onClick={() => window.location.href = link} className="cursor-pointer">{content}</div>;
  }
  return content;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
