function AutoPlanningApp() {
  try {
    const [planning, setPlanning] = React.useState([]);
    const [showPlanning, setShowPlanning] = React.useState(false);
    const [stats, setStats] = React.useState(null);
    const [selectedDay, setSelectedDay] = React.useState('all');

    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

    React.useEffect(() => {
      loadData();
    }, []);

    const loadData = () => {
      setPlanning(AutoPlanningGenerator.loadPlanning());
      setStats(AutoPlanningGenerator.getPlanningStats());
    };

    const handleGeneratePlanning = () => {
      try {
        const freeSlots = StorageManager.getFreeSlots();
        const subjects = StorageManager.getSubjects();
        const hobbies = StorageManager.getHobbies();

        if (freeSlots.length === 0) {
          alert('⚠️ Veuillez d\'abord ajouter vos temps libres !');
          window.location.href = 'free-time.html';
          return;
        }

        if (subjects.length === 0) {
          alert('⚠️ Veuillez d\'abord ajouter des matières à réviser !');
          window.location.href = 'subjects.html';
          return;
        }

        console.log('Données avant génération:', { freeSlots, subjects, hobbies });

        const generated = AutoPlanningGenerator.generateAutoPlanning(freeSlots, subjects, hobbies);

        console.log('Planning généré:', generated);

        if (generated.length === 0) {
          alert('⚠️ Aucun créneau disponible pour générer des sessions. Vérifiez que vos temps libres ne sont pas complètement occupés par des hobbies ou que les créneaux sont suffisamment longs (au moins 25 minutes).');
          return;
        }

        AutoPlanningGenerator.savePlanning(generated);
        setPlanning(generated);
        setShowPlanning(true);
        setStats(AutoPlanningGenerator.getPlanningStats());

        alert(`✅ Planning généré avec succès !\n${generated.length} sessions de révision planifiées.`);
      } catch (error) {
        console.error('Erreur lors de la génération du planning:', error);
        alert(`❌ Erreur lors de la génération du planning: ${error.message}\nVérifiez la console pour plus de détails.`);
      }
    };

    const handleSessionComplete = (sessionId, satisfaction) => {
      const updated = AutoPlanningGenerator.updateSessionStatus(sessionId, satisfaction);
      setPlanning(updated);
      setStats(AutoPlanningGenerator.getPlanningStats());
      
      if (satisfaction < 3) {
        alert('📌 Session reprogrammée car satisfaction faible !');
      }
    };

    const handleMarkAsMissed = (sessionId) => {
      const result = AutoPlanningGenerator.markAsMissed(sessionId);
      
      if (result.success) {
        loadData();
        alert('✅ Session marquée comme manquée et reprogrammée !');
      } else {
        loadData();
        alert('⚠️ Impossible de reprogrammer (pas de créneau disponible)');
      }
    };

    const getPendingSessions = () => {
      const pending = planning.filter(p => p.status === 'pending');
      if (selectedDay === 'all') return pending;
      return pending.filter(p => p.day === selectedDay);
    };

    const clearPlanning = () => {
      if (confirm('⚠️ Voulez-vous vraiment effacer tout le planning ?')) {
        AutoPlanningGenerator.savePlanning([]);
        setPlanning([]);
        setShowPlanning(false);
        setStats(null);
      }
    };

    return (
      <div className="min-h-screen bg-gray-50" data-name="auto-planning-app">
        <Navigation currentPage="auto-planning" />
        
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-3">Planning de Révision Automatique</h1>
            <p className="text-xl text-indigo-100">Généré intelligemment selon vos disponibilités</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 max-w-6xl">
          
          {/* Statistiques */}
          {stats && planning.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              <div className="card text-center">
                <div className="text-3xl font-bold text-indigo-600">{stats.total}</div>
                <div className="text-sm text-gray-600">Sessions</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
                <div className="text-sm text-gray-600">Terminées</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-orange-600">{stats.pending}</div>
                <div className="text-sm text-gray-600">En attente</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-red-600">{stats.missed}</div>
                <div className="text-sm text-gray-600">Manquées</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-purple-600">{stats.avgSatisfaction}/5</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="card mb-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">Générer mon planning</h2>
                <p className="text-gray-600">
                  L'algorithme va créer votre emploi du temps de révision optimal
                </p>
              </div>
              <div className="flex gap-2">
                {planning.length > 0 && (
                  <button onClick={clearPlanning} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                    <div className="flex items-center space-x-2">
                      <div className="icon-trash-2"></div>
                      <span>Effacer</span>
                    </div>
                  </button>
                )}
                <button onClick={handleGeneratePlanning} className="btn-primary px-6 py-3 text-lg">
                  <div className="flex items-center space-x-2">
                    <div className="icon-zap text-xl"></div>
                    <span>Générer</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Instructions si pas de planning */}
          {planning.length === 0 && (
            <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-indigo-600">
              <h3 className="text-xl font-bold mb-4">📋 Avant de générer votre planning :</h3>
              <div className="space-y-3">
                <ChecklistItem 
                  done={StorageManager.getFreeSlots().length > 0}
                  text="Ajouter vos temps libres"
                  link="free-time.html"
                />
                <ChecklistItem 
                  done={StorageManager.getSubjects().length > 0}
                  text="Ajouter vos matières à réviser"
                  link="subjects.html"
                />
                <ChecklistItem 
                  done={true}
                  text="Optionnel : Ajouter vos hobbies"
                  link="free-time.html"
                />
              </div>
            </div>
          )}

          {/* Planning généré */}
          {showPlanning && getPendingSessions().length > 0 && (
            <>
              {/* Filtre par jour */}
              <div className="card mb-6">
                <h3 className="font-bold mb-3">Filtrer par jour :</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedDay('all')}
                    className={`px-4 py-2 rounded-lg ${selectedDay === 'all' ? 'btn-primary' : 'bg-gray-200'}`}
                  >
                    Tous
                  </button>
                  {days.map(day => (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`px-4 py-2 rounded-lg ${selectedDay === day ? 'btn-primary' : 'bg-gray-200'}`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              {/* Liste des sessions */}
              <div className="card">
                <h2 className="text-2xl font-bold mb-4">
                  📅 Vos sessions de révision ({getPendingSessions().length})
                </h2>
                
                <div className="space-y-3">
                  {getPendingSessions().map(session => (
                    <SessionCard 
                      key={session.id} 
                      session={session} 
                      onComplete={handleSessionComplete}
                      onMarkMissed={handleMarkAsMissed}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Message si tout est fait */}
          {planning.length > 0 && getPendingSessions().length === 0 && (
            <div className="card text-center py-12">
              <div className="icon-check-circle text-6xl text-green-500 mb-4"></div>
              <h2 className="text-2xl font-bold mb-2">🎉 Toutes les sessions terminées !</h2>
              <p className="text-gray-600 mb-6">Félicitations, vous avez terminé toutes vos révisions planifiées.</p>
              <button onClick={handleGeneratePlanning} className="btn-primary">
                Générer un nouveau planning
              </button>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('AutoPlanningApp error:', error);
    return <div>Erreur de chargement</div>;
  }
}

function ChecklistItem({ done, text, link }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg">
      <div className="flex items-center space-x-3">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${done ? 'bg-green-500' : 'bg-gray-300'}`}>
          {done && <div className="icon-check text-white text-sm"></div>}
        </div>
        <span className={done ? 'text-green-700 font-medium' : 'text-gray-600'}>{text}</span>
      </div>
      {!done && link && (
        <button onClick={() => window.location.href = link} className="text-sm text-indigo-600 hover:underline">
          Ajouter →
        </button>
      )}
    </div>
  );
}

function SessionCard({ session, onComplete, onMarkMissed }) {
  const [showEval, setShowEval] = React.useState(false);
  const [satisfaction, setSatisfaction] = React.useState(3);

  const handleComplete = () => {
    onComplete(session.id, satisfaction);
    setShowEval(false);
  };

  const getPriorityColor = (priority) => {
    const colors = {
      1: 'border-red-500 bg-red-50',
      2: 'border-orange-500 bg-orange-50',
      3: 'border-yellow-500 bg-yellow-50',
      4: 'border-blue-500 bg-blue-50',
      5: 'border-green-500 bg-green-50'
    };
    return colors[priority] || colors[3];
  };

  return (
    <div className={`p-4 rounded-lg border-l-4 ${getPriorityColor(session.subjectPriority)}`}>
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <div className="icon-book-open text-indigo-600"></div>
            <h4 className="font-bold text-lg">{session.subjectName}</h4>
            {session.isRescheduled && (
              <span className="px-2 py-1 bg-orange-200 text-orange-800 text-xs rounded-full">
                Reprogrammé
              </span>
            )}
          </div>
          <div className="text-sm text-gray-600 space-y-1">
            <div className="flex items-center space-x-2">
              <div className="icon-calendar text-sm"></div>
              <span className="font-medium">{session.day}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="icon-clock text-sm"></div>
              <span>{session.startTime} - {session.endTime}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="icon-timer text-sm"></div>
              <span>{session.pomodoroSessions} session(s) Pomodoro</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => setShowEval(!showEval)}
            className="btn-primary text-sm px-4 py-2">
            Terminer
          </button>
          <button 
            onClick={() => onMarkMissed(session.id)}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200">
            Manquée
          </button>
        </div>
      </div>

      {showEval && (
        <div className="mt-4 p-4 bg-white rounded-lg border-2 border-indigo-200">
          <p className="text-sm font-medium mb-3">Comment évaluez-vous cette session ?</p>
          <div className="flex items-center space-x-2 mb-3">
            <input 
              type="range" 
              min="0" 
              max="5" 
              value={satisfaction}
              onChange={(e) => setSatisfaction(parseInt(e.target.value))}
              className="flex-1"
            />
            <span className="font-bold text-xl w-10">{satisfaction}/5</span>
          </div>
          <p className="text-xs text-gray-500 mb-3">
            0 = Très difficile | 5 = Très facile
            {satisfaction < 3 && <span className="text-orange-600 font-medium"> • Cette session sera reprogrammée automatiquement</span>}
          </p>
          <div className="flex gap-2">
            <button onClick={handleComplete} className="btn-primary flex-1">
              Valider
            </button>
            <button onClick={() => setShowEval(false)} className="px-4 py-2 bg-gray-200 rounded-lg">
              Annuler
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AutoPlanningApp />);
