function CodingApp() {
  try {
    const [selectedLanguage, setSelectedLanguage] = React.useState('all');

    const codingResources = {
      python: [
        {
          id: 1,
          name: "Python.org - Documentation officielle",
          description: "Guide officiel et tutoriels Python pour débutants",
          url: "https://docs.python.org/fr/3/tutorial/",
          level: "Débutant",
          type: "Documentation",
          icon: "book-open"
        },
        {
          id: 2,
          name: "Codecademy Python",
          description: "Cours interactif Python du niveau débutant à avancé",
          url: "https://www.codecademy.com/learn/learn-python-3",
          level: "Tous niveaux",
          type: "Cours interactif",
          icon: "code"
        },
        {
          id: 3,
          name: "FreeCodeCamp Python (YouTube)",
          description: "Cours complet Python en vidéo - 4h30",
          url: "https://www.youtube.com/watch?v=rfscVS0vtbw",
          level: "Débutant",
          type: "Vidéo",
          icon: "video"
        },
        {
          id: 4,
          name: "Real Python",
          description: "Tutoriels Python avancés et bonnes pratiques",
          url: "https://realpython.com",
          level: "Intermédiaire",
          type: "Articles",
          icon: "file-text"
        }
      ],
      html: [
        {
          id: 5,
          name: "MDN Web Docs - HTML",
          description: "Documentation complète HTML par Mozilla",
          url: "https://developer.mozilla.org/fr/docs/Web/HTML",
          level: "Tous niveaux",
          type: "Documentation",
          icon: "book-open"
        },
        {
          id: 6,
          name: "W3Schools HTML",
          description: "Tutoriels HTML interactifs avec exemples pratiques",
          url: "https://www.w3schools.com/html/",
          level: "Débutant",
          type: "Tutoriel",
          icon: "code"
        },
        {
          id: 7,
          name: "FreeCodeCamp HTML (YouTube)",
          description: "HTML complet pour débutants en 2h",
          url: "https://www.youtube.com/watch?v=pQN-pnXPaVg",
          level: "Débutant",
          type: "Vidéo",
          icon: "video"
        }
      ],
      css: [
        {
          id: 8,
          name: "MDN Web Docs - CSS",
          description: "Guide complet CSS et propriétés modernes",
          url: "https://developer.mozilla.org/fr/docs/Web/CSS",
          level: "Tous niveaux",
          type: "Documentation",
          icon: "book-open"
        },
        {
          id: 9,
          name: "CSS Tricks",
          description: "Astuces et tutoriels CSS avancés",
          url: "https://css-tricks.com",
          level: "Intermédiaire",
          type: "Blog",
          icon: "star"
        },
        {
          id: 10,
          name: "Flexbox Froggy",
          description: "Apprendre Flexbox en jouant",
          url: "https://flexboxfroggy.com/#fr",
          level: "Débutant",
          type: "Jeu",
          icon: "gamepad-2"
        },
        {
          id: 11,
          name: "Grid Garden",
          description: "Maîtriser CSS Grid de façon ludique",
          url: "https://cssgridgarden.com/#fr",
          level: "Débutant",
          type: "Jeu",
          icon: "gamepad-2"
        }
      ],
      javascript: [
        {
          id: 12,
          name: "MDN Web Docs - JavaScript",
          description: "Documentation officielle JavaScript",
          url: "https://developer.mozilla.org/fr/docs/Web/JavaScript",
          level: "Tous niveaux",
          type: "Documentation",
          icon: "book-open"
        },
        {
          id: 13,
          name: "JavaScript.info",
          description: "Tutoriel moderne JavaScript du débutant à expert",
          url: "https://javascript.info",
          level: "Tous niveaux",
          type: "Tutoriel",
          icon: "code"
        },
        {
          id: 14,
          name: "FreeCodeCamp JavaScript (YouTube)",
          description: "Cours JavaScript complet - 7h30",
          url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
          level: "Débutant",
          type: "Vidéo",
          icon: "video"
        },
        {
          id: 15,
          name: "Eloquent JavaScript",
          description: "Livre gratuit JavaScript approfondi",
          url: "https://eloquentjavascript.net",
          level: "Intermédiaire",
          type: "Livre",
          icon: "book"
        }
      ]
    };

    const languages = [
      { id: 'all', name: 'Tous', icon: 'code-2', color: 'from-gray-500 to-gray-600' },
      { id: 'python', name: 'Python', icon: 'code', color: 'from-blue-500 to-cyan-600' },
      { id: 'html', name: 'HTML', icon: 'layout', color: 'from-orange-500 to-red-600' },
      { id: 'css', name: 'CSS', icon: 'palette', color: 'from-purple-500 to-pink-600' },
      { id: 'javascript', name: 'JavaScript', icon: 'zap', color: 'from-yellow-500 to-orange-600' }
    ];

    const getFilteredResources = () => {
      if (selectedLanguage === 'all') {
        return Object.values(codingResources).flat();
      }
      return codingResources[selectedLanguage] || [];
    };

    const getLevelColor = (level) => {
      const colors = {
        'Débutant': 'bg-green-100 text-green-700',
        'Intermédiaire': 'bg-orange-100 text-orange-700',
        'Avancé': 'bg-red-100 text-red-700',
        'Tous niveaux': 'bg-blue-100 text-blue-700'
      };
      return colors[level] || colors['Tous niveaux'];
    };

    return (
      <div className="min-h-screen bg-gray-50" data-name="coding-app">
        <Navigation currentPage="coding" />
        
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="icon-code text-6xl mb-4"></div>
              <h1 className="text-4xl font-bold mb-3">Apprendre à coder</h1>
              <p className="text-xl text-indigo-100">
                Ressources et tutoriels pour maîtriser Python, HTML, CSS et JavaScript
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 max-w-6xl">
          
          {/* Sélecteur de langage */}
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-4">Choisissez un langage</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {languages.map(lang => (
                <button
                  key={lang.id}
                  onClick={() => setSelectedLanguage(lang.id)}
                  className={`p-4 rounded-xl transition-all transform hover:scale-105 ${
                    selectedLanguage === lang.id 
                      ? 'ring-4 ring-indigo-600 ring-opacity-50' 
                      : 'hover:shadow-lg'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-2 bg-gradient-to-br ${lang.color}`}>
                    <div className={`icon-${lang.icon} text-2xl text-white`}></div>
                  </div>
                  <div className="font-medium text-center">{lang.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Parcours d'apprentissage recommandé */}
          <div className="card mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-indigo-600">
            <h2 className="text-xl font-bold mb-3 flex items-center space-x-2">
              <div className="icon-map text-indigo-600"></div>
              <span>Parcours recommandé</span>
            </h2>
            <div className="space-y-2 text-gray-700">
              <p>📚 <strong>Étape 1 :</strong> Commencez par HTML pour structurer vos pages</p>
              <p>🎨 <strong>Étape 2 :</strong> Apprenez CSS pour styliser votre contenu</p>
              <p>⚡ <strong>Étape 3 :</strong> Maîtrisez JavaScript pour l'interactivité</p>
              <p>🐍 <strong>Étape 4 :</strong> Explorez Python pour la logique et les données</p>
            </div>
          </div>

          {/* Ressources filtrées */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {getFilteredResources().map(resource => (
              <div
                key={resource.id}
                className="card hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer"
                onClick={() => window.open(resource.url, '_blank', 'noopener,noreferrer')}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 flex-shrink-0">
                    <div className={`icon-${resource.icon} text-2xl text-white`}></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">{resource.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{resource.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(resource.level)}`}>
                        {resource.level}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                        {resource.type}
                      </span>
                    </div>
                    <div className="flex items-center text-indigo-600 font-medium text-sm">
                      <span>Accéder à la ressource</span>
                      <div className="icon-arrow-right ml-2"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Plateformes d'apprentissage */}
          <div className="mt-8 card bg-gradient-to-br from-purple-50 to-pink-50">
            <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
              <div className="icon-graduation-cap text-purple-600"></div>
              <span>Plateformes d'apprentissage complètes</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <PlatformCard 
                name="FreeCodeCamp"
                description="Curriculum complet gratuit avec certifications"
                url="https://www.freecodecamp.org"
                icon="award"
                color="from-green-500 to-emerald-600"
              />
              <PlatformCard 
                name="Codecademy"
                description="Cours interactifs pour tous les langages"
                url="https://www.codecademy.com"
                icon="terminal"
                color="from-blue-500 to-cyan-600"
              />
              <PlatformCard 
                name="The Odin Project"
                description="Parcours développeur web complet"
                url="https://www.theodinproject.com"
                icon="compass"
                color="from-orange-500 to-red-600"
              />
              <PlatformCard 
                name="Scrimba"
                description="Apprentissage interactif par la pratique"
                url="https://scrimba.com"
                icon="play-circle"
                color="from-purple-500 to-pink-600"
              />
            </div>
          </div>

          {/* Conseils */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card text-center">
              <div className="icon-target text-4xl text-green-500 mb-3"></div>
              <h3 className="font-bold mb-2">Pratiquez quotidiennement</h3>
              <p className="text-sm text-gray-600">
                15-30 minutes par jour valent mieux que 3h une fois par semaine
              </p>
            </div>
            <div className="card text-center">
              <div className="icon-lightbulb text-4xl text-yellow-500 mb-3"></div>
              <h3 className="font-bold mb-2">Créez des projets</h3>
              <p className="text-sm text-gray-600">
                La meilleure façon d'apprendre est de construire quelque chose
              </p>
            </div>
            <div className="card text-center">
              <div className="icon-users text-4xl text-blue-500 mb-3"></div>
              <h3 className="font-bold mb-2">Rejoignez une communauté</h3>
              <p className="text-sm text-gray-600">
                Échangez avec d'autres apprenants et développeurs
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CodingApp error:', error);
    return <div>Erreur de chargement</div>;
  }
}

function PlatformCard({ name, description, url, icon, color }) {
  return (
    <div 
      onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
      className="p-4 bg-white rounded-lg hover:shadow-lg transition-all cursor-pointer"
    >
      <div className="flex items-center space-x-3">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-gradient-to-br ${color}`}>
          <div className={`icon-${icon} text-xl text-white`}></div>
        </div>
        <div className="flex-1">
          <h4 className="font-bold">{name}</h4>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        <div className="icon-external-link text-gray-400"></div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CodingApp />);
