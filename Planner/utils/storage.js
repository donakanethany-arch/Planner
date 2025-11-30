const StorageManager = {
  
  // Gestion des matières à réviser
  getSubjects: function() {
    const subjects = localStorage.getItem('subjects');
    return subjects ? JSON.parse(subjects) : [];
  },
  
  saveSubjects: function(subjects) {
    localStorage.setItem('subjects', JSON.stringify(subjects));
  },
  
  // Gestion des temps libres (NOUVEAU)
  getFreeSlots: function() {
    const slots = localStorage.getItem('freeSlots');
    return slots ? JSON.parse(slots) : [];
  },
  
  saveFreeSlots: function(slots) {
    localStorage.setItem('freeSlots', JSON.stringify(slots));
  },
  
  // Gestion des hobbies (activités qui bloquent les créneaux)
  getHobbies: function() {
    const hobbies = localStorage.getItem('hobbies');
    return hobbies ? JSON.parse(hobbies) : [];
  },
  
  saveHobbies: function(hobbies) {
    localStorage.setItem('hobbies', JSON.stringify(hobbies));
  },
  
  // Gestion des sessions Pomodoro
  getSessions: function() {
    const sessions = localStorage.getItem('sessions');
    return sessions ? JSON.parse(sessions) : [];
  },
  
  addSession: function(sessionData) {
    const sessions = this.getSessions();
    const newSession = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...sessionData
    };
    sessions.push(newSession);
    localStorage.setItem('sessions', JSON.stringify(sessions));
    return newSession;
  },
  
  // Gestion de la bibliothèque
  getLibrary: function() {
    const library = localStorage.getItem('library');
    return library ? JSON.parse(library) : [];
  },
  
  saveLibrary: function(resources) {
    localStorage.setItem('library', JSON.stringify(resources));
  },
  
  // Réinitialisation complète
  clearAll: function() {
    const confirmClear = confirm('⚠️ Êtes-vous sûr de vouloir supprimer toutes les données ?');
    if (confirmClear) {
      localStorage.clear();
      window.location.reload();
    }
  },
  
  // Export des données
  exportData: function() {
    const data = {
      subjects: this.getSubjects(),
      freeSlots: this.getFreeSlots(),
      hobbies: this.getHobbies(),
      sessions: this.getSessions(),
      library: this.getLibrary(),
      planning: JSON.parse(localStorage.getItem('autoPlanning') || '[]'),
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Planner-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },
  
  // Import des données
  importData: function(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.subjects) this.saveSubjects(data.subjects);
      if (data.freeSlots) this.saveFreeSlots(data.freeSlots);
      if (data.hobbies) this.saveHobbies(data.hobbies);
      if (data.sessions) localStorage.setItem('sessions', JSON.stringify(data.sessions));
      if (data.library) this.saveLibrary(data.library);
      if (data.planning) localStorage.setItem('autoPlanning', JSON.stringify(data.planning));
      
      alert('✅ Données importées avec succès !');
      window.location.reload();
    } catch (error) {
      alert('❌ Erreur lors de l\'import des données');
      console.error(error);
    }
  },
  
  // Statistiques globales
  getGlobalStats: function() {
    const subjects = this.getSubjects();
    const freeSlots = this.getFreeSlots();
    const hobbies = this.getHobbies();
    const sessions = this.getSessions();
    const library = this.getLibrary();
    
    const totalStudyTime = sessions.reduce((acc, s) => acc + s.duration, 0);
    const avgQuality = sessions.length > 0 
      ? (sessions.reduce((acc, s) => acc + s.quality, 0) / sessions.length).toFixed(1)
      : 0;
    
    return {
      subjectsCount: subjects.length,
      freeSlotsCount: freeSlots.length,
      hobbiesCount: hobbies.length,
      sessionsCount: sessions.length,
      libraryCount: library.length,
      totalStudyTime,
      avgQuality
    };
  }
};
