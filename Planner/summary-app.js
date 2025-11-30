function SummaryApp() {
  try {
    // Sites recommandés pour générer des résumés et quiz
    const summaryTools = [
      {
        id: 1,
        name: "NotebookLM",
        description: "IA spécialisée dans l'analyse et le résumé de documents éducatifs",
        url: "https://notebooklm.google.com",
        icon: "book-open",
        color: "from-blue-500 to-indigo-600",
        features: ["Résumés intelligents", "Analyse de PDF", "Questions contextuelles", "Sources citées"]
      },
      {
        id: 2,
        name: "ChatGPT",
        description: "IA puissante pour résumer vos cours et créer des quiz personnalisés",
        url: "https://chat.openai.com",
        icon: "sparkles",
        color: "from-green-500 to-emerald-600",
        features: ["Résumés détaillés", "Quiz interactifs", "Questions/Réponses", "Flashcards"]
      },
      {
        id: 3,
        name: "Claude AI",
        description: "Assistant IA pour analyser vos documents et créer des fiches de révision",
        url: "https://claude.ai",
        icon: "brain",
        color: "from-orange-500 to-red-600",
        features: ["Analyse de PDF", "Fiches synthétiques", "Exercices pratiques", "Explications détaillées"]
      },
      {
        id: 4,
        name: "Quizlet",
        description: "Plateforme pour créer des flashcards et réviser efficacement",
        url: "https://quizlet.com",
        icon: "layers",
        color: "from-blue-500 to-cyan-600",
        features: ["Flashcards", "Jeux de révision", "Tests pratiques", "Mode apprentissage"]
      },
      {
        id: 5,
        name: "Notion AI",
        description: "Organisez vos notes et générez des résumés automatiquement",
        url: "https://www.notion.so",
        icon: "file-text",
        color: "from-purple-500 to-pink-600",
        features: ["Prise de notes", "Résumés auto", "Organisation", "Collaboration"]
      },
      {
        id: 6,
        name: "Grammarly",
        description: "Améliorez vos résumés et vérifiez votre orthographe",
        url: "https://www.grammarly.com",
        icon: "check-circle",
        color: "from-indigo-500 to-purple-600",
        features: ["Correction", "Suggestions", "Clarté", "Style"]
      },
      {
        id: 7,
        name: "Summarizer.org",
        description: "Résumez rapidement vos textes longs en quelques clics",
        url: "https://www.summarizer.org",
        icon: "zap",
        color: "from-yellow-500 to-orange-600",
        features: ["Résumé rapide", "Ajustable", "Multilingue", "Gratuit"]
      }
    ];

    const handleOpenTool = (url) => {
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
      <div className="min-h-screen bg-gray-50" data-name="summary-app">
        <Navigation currentPage="summary" />
        
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="icon-sparkles text-6xl mb-4"></div>
              <h1 className="text-4xl font-bold mb-3">Résumé des cours & Quiz</h1>
              <p className="text-xl text-indigo-100">
                Utilisez ces outils IA pour générer des résumés, quiz et fiches de révision
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 max-w-6xl">
          
          {/* Guide d'utilisation */}
          <div className="card mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-indigo-600">
            <h2 className="text-xl font-bold mb-3 flex items-center space-x-2">
              <div className="icon-info text-indigo-600"></div>
              <span>Comment utiliser ces outils ?</span>
            </h2>
            <div className="space-y-2 text-gray-700">
              <p>✅ <strong>Étape 1 :</strong> Choisissez un outil ci-dessous selon vos besoins</p>
              <p>✅ <strong>Étape 2 :</strong> Copiez vos notes ou téléchargez vos PDF de cours</p>
              <p>✅ <strong>Étape 3 :</strong> Demandez à l'IA de créer un résumé ou un quiz</p>
              <p>✅ <strong>Étape 4 :</strong> Utilisez les résumés pour vos sessions Pomodoro !</p>
            </div>
          </div>

          {/* Grille des outils */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {summaryTools.map(tool => (
              <div 
                key={tool.id}
                className="card hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer"
                onClick={() => handleOpenTool(tool.url)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center bg-gradient-to-br ${tool.color} flex-shrink-0`}>
                    <div className={`icon-${tool.icon} text-3xl text-white`}></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{tool.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {tool.features.map((feature, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center text-indigo-600 font-medium text-sm">
                      <span>Accéder à l'outil</span>
                      <div className="icon-arrow-right ml-2"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Section tutoriels */}
          <div className="mt-8 card bg-gradient-to-br from-purple-50 to-pink-50">
            <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
              <div className="icon-video text-purple-600"></div>
              <span>Tutoriels recommandés</span>
            </h2>
            <div className="space-y-3">
              <TutorialLink 
                title="Comment utiliser ChatGPT pour résumer vos cours"
                url="https://www.youtube.com/results?search_query=chatgpt+résumer+cours"
                platform="YouTube"
              />
              <TutorialLink 
                title="Créer des flashcards efficaces avec Quizlet"
                url="https://www.youtube.com/results?search_query=quizlet+flashcards+tutorial"
                platform="YouTube"
              />
              <TutorialLink 
                title="Notion AI pour étudiants : guide complet"
                url="https://www.youtube.com/results?search_query=notion+ai+students+tutorial"
                platform="YouTube"
              />
            </div>
          </div>

          {/* Conseils */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card text-center">
              <div className="icon-lightbulb text-4xl text-yellow-500 mb-3"></div>
              <h3 className="font-bold mb-2">Conseil 1</h3>
              <p className="text-sm text-gray-600">
                Demandez à l'IA de créer des quiz avec différents niveaux de difficulté
              </p>
            </div>
            <div className="card text-center">
              <div className="icon-target text-4xl text-green-500 mb-3"></div>
              <h3 className="font-bold mb-2">Conseil 2</h3>
              <p className="text-sm text-gray-600">
                Utilisez les résumés générés pendant vos sessions Pomodoro
              </p>
            </div>
            <div className="card text-center">
              <div className="icon-refresh-cw text-4xl text-blue-500 mb-3"></div>
              <h3 className="font-bold mb-2">Conseil 3</h3>
              <p className="text-sm text-gray-600">
                Régénérez les quiz régulièrement pour tester votre progression
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('SummaryApp error:', error);
    return <div>Erreur de chargement</div>;
  }
}

function TutorialLink({ title, url, platform }) {
  return (
    <a 
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-md transition-all"
    >
      <div className="flex items-center space-x-3">
        <div className="icon-play-circle text-2xl text-red-600"></div>
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-xs text-gray-500">{platform}</div>
        </div>
      </div>
      <div className="icon-external-link text-gray-400"></div>
    </a>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<SummaryApp />);
