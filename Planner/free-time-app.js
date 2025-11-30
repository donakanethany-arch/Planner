function FreeTimeApp() {
  try {
    const [freeSlots, setFreeSlots] = React.useState([]);
    const [hobbies, setHobbies] = React.useState([]);
    const [showFreeForm, setShowFreeForm] = React.useState(false);
    const [showHobbyForm, setShowHobbyForm] = React.useState(false);
    
    const [freeForm, setFreeForm] = React.useState({
      day: 'Lundi',
      startTime: '08:00',
      endTime: '18:00',
      description: ''
    });
    
    const [hobbyForm, setHobbyForm] = React.useState({
      name: '',
      day: 'Lundi',
      startTime: '19:00',
      endTime: '20:00'
    });

    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

    React.useEffect(() => {
      loadData();
    }, []);

    const loadData = () => {
      setFreeSlots(StorageManager.getFreeSlots());
      setHobbies(StorageManager.getHobbies());
    };

    const handleFreeSlotSubmit = (e) => {
      e.preventDefault();
      const newSlots = [...freeSlots, { 
        ...freeForm, 
        id: Date.now().toString(),
        type: 'free'
      }];
      StorageManager.saveFreeSlots(newSlots);
      setFreeSlots(newSlots);
      setFreeForm({ day: 'Lundi', startTime: '08:00', endTime: '18:00', description: '' });
      setShowFreeForm(false);
    };

    const handleHobbySubmit = (e) => {
      e.preventDefault();
      const newHobbies = [...hobbies, { 
        ...hobbyForm, 
        id: Date.now().toString(),
        type: 'hobby'
      }];
      StorageManager.saveHobbies(newHobbies);
      setHobbies(newHobbies);
      setHobbyForm({ name: '', day: 'Lundi', startTime: '19:00', endTime: '20:00' });
      setShowHobbyForm(false);
    };

    const handleDeleteFreeSlot = (id) => {
      const filtered = freeSlots.filter(s => s.id !== id);
      StorageManager.saveFreeSlots(filtered);
      setFreeSlots(filtered);
    };

    const handleDeleteHobby = (id) => {
      const filtered = hobbies.filter(h => h.id !== id);
      StorageManager.saveHobbies(filtered);
      setHobbies(filtered);
    };

    const applyToAllDays = () => {
      if (freeSlots.length === 0) {
        alert('Ajoutez d\'abord un créneau libre !');
        return;
      }
      
      const lastSlot = freeSlots[freeSlots.length - 1];
      const newSlots = [...freeSlots];
      
      days.forEach(day => {
        if (day !== lastSlot.day) {
          newSlots.push({
            id: Date.now().toString() + day,
            day: day,
            startTime: lastSlot.startTime,
            endTime: lastSlot.endTime,
            description: lastSlot.description,
            type: 'free'
          });
        }
      });
      
      StorageManager.saveFreeSlots(newSlots);
      setFreeSlots(newSlots);
      alert('✅ Créneau appliqué à tous les jours !');
    };

    const getTotalFreeTime = () => {
      return freeSlots.reduce((acc, slot) => {
        const start = timeToMinutes(slot.startTime);
        const end = timeToMinutes(slot.endTime);
        return acc + (end - start);
      }, 0);
    };

    const timeToMinutes = (time) => {
      const [hours, minutes] = time.split(':').map(Number);
      return hours * 60 + minutes;
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation currentPage="free-time" />
        
        <div className="bg-gradient-to-br from-green-500 via-teal-500 to-cyan-500 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="icon-clock text-6xl mb-4"></div>
              <h1 className="text-4xl font-bold mb-3">Mes Temps Libres</h1>
              <p className="text-xl text-green-100">
                Définissez vos créneaux disponibles et vos activités
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 max-w-6xl">
          
          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="card text-center">
              <div className="text-3xl font-bold text-green-600">
                {Math.floor(getTotalFreeTime() / 60)}h {getTotalFreeTime() % 60}min
              </div>
              <div className="text-sm text-gray-600">Temps libre total/semaine</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-blue-600">{freeSlots.length}</div>
              <div className="text-sm text-gray-600">Créneaux libres</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-orange-600">{hobbies.length}</div>
              <div className="text-sm text-gray-600">Activités/Hobbies</div>
            </div>
          </div>

          {/* Section Temps Libres */}
          <div className="card mb-8">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-bold">⏰ Mes Créneaux Libres</h2>
                <p className="text-gray-600 text-sm">Quand êtes-vous disponible pour réviser ?</p>
              </div>
              <div className="flex gap-2">
                <button onClick={applyToAllDays} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="icon-copy"></div>
                    <span>Appliquer à tous les jours</span>
                  </div>
                </button>
                <button onClick={() => setShowFreeForm(!showFreeForm)} className="btn-primary">
                  <div className="flex items-center space-x-2">
                    <div className="icon-plus"></div>
                    <span>Ajouter</span>
                  </div>
                </button>
              </div>
            </div>

            {showFreeForm && (
              <form onSubmit={handleFreeSlotSubmit} className="bg-green-50 p-4 rounded-lg mb-4 border-2 border-green-200">
                <h3 className="font-bold mb-3">Nouveau créneau libre</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Description (ex: Journée libre, Matinée...)"
                    className="input-field"
                    value={freeForm.description}
                    onChange={(e) => setFreeForm({...freeForm, description: e.target.value})}
                  />
                  <select className="input-field" value={freeForm.day}
                    onChange={(e) => setFreeForm({...freeForm, day: e.target.value})}>
                    {days.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium text-gray-700">De</label>
                      <input type="time" className="input-field" value={freeForm.startTime}
                        onChange={(e) => setFreeForm({...freeForm, startTime: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">À</label>
                      <input type="time" className="input-field" value={freeForm.endTime}
                        onChange={(e) => setFreeForm({...freeForm, endTime: e.target.value})} />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full">Enregistrer</button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {freeSlots.map(slot => (
                <div key={slot.id} className="p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border-l-4 border-green-500">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="icon-calendar text-green-600"></div>
                        <span className="font-bold">{slot.day}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {slot.startTime} - {slot.endTime}
                      </div>
                      {slot.description && (
                        <div className="text-sm text-gray-500 mt-1">{slot.description}</div>
                      )}
                    </div>
                    <button onClick={() => handleDeleteFreeSlot(slot.id)} 
                      className="text-red-500 hover:text-red-700">
                      <div className="icon-trash-2"></div>
                    </button>
                  </div>
                </div>
              ))}
              {freeSlots.length === 0 && (
                <div className="col-span-2 text-center py-8 text-gray-400">
                  <div className="icon-clock text-6xl mb-3"></div>
                  <p>Aucun créneau libre défini</p>
                  <p className="text-sm">Ajoutez vos disponibilités pour générer votre planning</p>
                </div>
              )}
            </div>
          </div>

          {/* Section Hobbies */}
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-bold">🎯 Mes Activités & Hobbies</h2>
                <p className="text-gray-600 text-sm">Ces créneaux seront bloqués (pas de révision)</p>
              </div>
              <button onClick={() => setShowHobbyForm(!showHobbyForm)} className="btn-primary">
                <div className="flex items-center space-x-2">
                  <div className="icon-plus"></div>
                  <span>Ajouter</span>
                </div>
              </button>
            </div>

            {showHobbyForm && (
              <form onSubmit={handleHobbySubmit} className="bg-orange-50 p-4 rounded-lg mb-4 border-2 border-orange-200">
                <h3 className="font-bold mb-3">Nouvelle activité</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Nom (ex: Sport, Sortie, Détente...)"
                    className="input-field"
                    value={hobbyForm.name}
                    onChange={(e) => setHobbyForm({...hobbyForm, name: e.target.value})}
                    required
                  />
                  <select className="input-field" value={hobbyForm.day}
                    onChange={(e) => setHobbyForm({...hobbyForm, day: e.target.value})}>
                    {days.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <div className="grid grid-cols-2 gap-3">
                    <input type="time" className="input-field" value={hobbyForm.startTime}
                      onChange={(e) => setHobbyForm({...hobbyForm, startTime: e.target.value})} />
                    <input type="time" className="input-field" value={hobbyForm.endTime}
                      onChange={(e) => setHobbyForm({...hobbyForm, endTime: e.target.value})} />
                  </div>
                  <button type="submit" className="btn-primary w-full">Enregistrer</button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {hobbies.map(hobby => (
                <div key={hobby.id} className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border-l-4 border-orange-500">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="icon-star text-orange-600"></div>
                        <span className="font-bold">{hobby.name}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {hobby.day} • {hobby.startTime} - {hobby.endTime}
                      </div>
                    </div>
                    <button onClick={() => handleDeleteHobby(hobby.id)} 
                      className="text-red-500 hover:text-red-700">
                      <div className="icon-trash-2"></div>
                    </button>
                  </div>
                </div>
              ))}
              {hobbies.length === 0 && (
                <div className="col-span-2 text-center py-8 text-gray-400">
                  <div className="icon-star text-6xl mb-3"></div>
                  <p>Aucune activité définie</p>
                </div>
              )}
            </div>
          </div>

          {/* Bouton vers planning auto */}
          <div className="mt-8 text-center">
            <button 
              onClick={() => window.location.href = 'auto-planning.html'}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all transform hover:scale-105">
              <div className="flex items-center space-x-3">
                <div className="icon-zap text-2xl"></div>
                <span>Générer mon planning de révision →</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('FreeTimeApp error:', error);
    return <div>Erreur de chargement</div>;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<FreeTimeApp />);
