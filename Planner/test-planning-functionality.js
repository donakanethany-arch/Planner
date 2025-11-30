// Test script for auto-planning functionality
// This simulates the browser environment for testing

// Mock localStorage
global.localStorage = {
  data: {},
  getItem: function(key) {
    return this.data[key] || null;
  },
  setItem: function(key, value) {
    this.data[key] = value;
  },
  removeItem: function(key) {
    delete this.data[key];
  },
  clear: function() {
    this.data = {};
  }
};

// Mock console for better output
const originalConsole = console;
global.console = {
  ...originalConsole,
  log: (...args) => {
    originalConsole.log('[TEST]', ...args);
  },
  error: (...args) => {
    originalConsole.error('[TEST ERROR]', ...args);
  }
};

// Load the modules (simulating browser script loading)
const fs = require('fs');

// Load storage.js
eval(fs.readFileSync('./utils/storage.js', 'utf8'));

// Load auto-planning.js
eval(fs.readFileSync('./utils/auto-planning.js', 'utf8'));

console.log('=== Testing Auto-Planning Functionality ===\n');

// Test 1: Basic functionality test
console.log('Test 1: Basic functionality with sample data');

const sampleFreeSlots = [
  { id: 1, day: 'Lundi', startTime: '09:00', endTime: '12:00' },
  { id: 2, day: 'Mardi', startTime: '14:00', endTime: '17:00' },
  { id: 3, day: 'Mercredi', startTime: '10:00', endTime: '11:30' }
];

const sampleSubjects = [
  { id: 1, name: 'Mathématiques', priority: 1, estimatedTime: 60 },
  { id: 2, name: 'Physique', priority: 2, estimatedTime: 45 },
  { id: 3, name: 'Chimie', priority: 3, estimatedTime: 30 }
];

const sampleHobbies = [
  { id: 1, day: 'Lundi', startTime: '10:00', endTime: '11:00', name: 'Sport' }
];

// Save sample data
StorageManager.saveFreeSlots(sampleFreeSlots);
StorageManager.saveSubjects(sampleSubjects);
StorageManager.saveHobbies(sampleHobbies);

console.log('Sample data saved:');
console.log('- Free slots:', sampleFreeSlots.length);
console.log('- Subjects:', sampleSubjects.length);
console.log('- Hobbies:', sampleHobbies.length);

try {
  // Test generation
  const generatedPlanning = AutoPlanningGenerator.generateAutoPlanning(
    sampleFreeSlots,
    sampleSubjects,
    sampleHobbies
  );

  console.log('\n✅ Generation successful!');
  console.log('Generated sessions:', generatedPlanning.length);

  if (generatedPlanning.length > 0) {
    console.log('\nFirst session details:');
    console.log(JSON.stringify(generatedPlanning[0], null, 2));

    // Save the planning
    AutoPlanningGenerator.savePlanning(generatedPlanning);
    console.log('Planning saved to localStorage');

    // Test loading
    const loadedPlanning = AutoPlanningGenerator.loadPlanning();
    console.log('Planning loaded from localStorage:', loadedPlanning.length, 'sessions');

    // Test stats
    const stats = AutoPlanningGenerator.getPlanningStats();
    console.log('\nPlanning stats:', stats);
  } else {
    console.log('❌ No sessions were generated!');
  }

} catch (error) {
  console.error('❌ Generation failed:', error.message);
  console.error('Stack trace:', error.stack);
}

// Test 2: Edge case - no free slots
console.log('\n=== Test 2: No free slots ===');
try {
  const emptyPlanning = AutoPlanningGenerator.generateAutoPlanning([], sampleSubjects, []);
  console.log('Empty slots result:', emptyPlanning.length, 'sessions (expected: 0)');
} catch (error) {
  console.error('❌ Error with empty slots:', error.message);
}

// Test 3: Edge case - no subjects
console.log('\n=== Test 3: No subjects ===');
try {
  const noSubjectsPlanning = AutoPlanningGenerator.generateAutoPlanning(sampleFreeSlots, [], []);
  console.log('No subjects result:', noSubjectsPlanning.length, 'sessions (expected: 0)');
} catch (error) {
  console.error('❌ Error with no subjects:', error.message);
}

console.log('\n=== Testing Complete ===');
