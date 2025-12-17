<script setup lang="ts">
import { ref, reactive } from 'vue';
import type { SkillIcon } from '../types';

const availableSkills = ref<SkillIcon[]>([
  { id: 'python', name: 'Python', color: '#3776AB' },
  { id: 'vue', name: 'Vue.js', color: '#4FC08D' },
  { id: 'react', name: 'React', color: '#61DAFB' },
  { id: 'ts', name: 'TypeScript', color: '#3178C6' },
  { id: 'js', name: 'JavaScript', color: '#F7DF1E' },
  { id: 'docker', name: 'Docker', color: '#2496ED' },
]);

const newSkill = reactive({
  name: '',
  color: '#0073b1'
});

const addCustomSkill = () => {
  if (newSkill.name.trim() === '') return;

  const skillToAdd: SkillIcon = {
    id: `custom-${Date.now()}`,
    name: newSkill.name,
    color: newSkill.color
  };

  availableSkills.value.unshift(skillToAdd); 
  
  newSkill.name = '';
};

const onDragStart = (event: DragEvent, skill: SkillIcon) => {
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'copy';
    event.dataTransfer.effectAllowed = 'copy';
    event.dataTransfer.setData('application/json', JSON.stringify(skill));
  }
};
</script>

<template>
  <aside class="sidebar">
    <h3>Compétences</h3>
    
    <div class="add-skill-box">
      <input 
        type="text" 
        v-model="newSkill.name" 
        placeholder="Ajouter une techno..." 
        @keyup.enter="addCustomSkill"
      />
      <div class="color-row">
        <input type="color" v-model="newSkill.color" title="Choisir la couleur" />
        <button @click="addCustomSkill" :disabled="!newSkill.name">Ajouter</button>
      </div>
    </div>
    
    <div class="skills-grid">
      <p class="hint">Glissez les éléments sur la bannière</p>

      <div 
        v-for="skill in availableSkills" 
        :key="skill.id" 
        class="skill-item"
        draggable="true"
        @dragstart="onDragStart($event, skill)"
      >
        <span class="dot" :style="{ background: skill.color }"></span>
        {{ skill.name }}
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-flow: row wrap;
  gap: 10px;
  width: 100%;
  background: #fff;
  border-right: 1px solid #eee;
  margin: 10px;
  box-sizing: border-box;
  text-align: center;
}

h3 { width: 100%; margin-top: 0; margin-bottom: 15px; font-size: 1.1rem; color: #333; }

.add-skill-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: #f8f9fa;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.add-skill-box input[type="text"] {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
}

.color-row {
  display: flex;
  gap: 8px;
  height: 35px;
}

.color-row input[type="color"] {
  width: 40px;
  height: 100%;
  border: none;
  padding: 0;
  background: none;
  cursor: pointer;
}

.color-row button {
  flex: 1;
  background: #0073b1;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.85rem;
}

.color-row button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.hint { 
  width: 100%;
  font-size: 0.75rem; 
  color: #888; 
  margin-bottom: 15px; 
  text-align: center;
  font-style: italic;
}

.skills-grid {
  display: flex;
  flex-flow: row wrap;
  justify-content: center;
  gap: 10px;
}

.skill-item {
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: grab;
  background: white;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.skill-item:hover {
  border-color: #0073b1;
  background: #f0f7ff;
  transform: translateX(5px);
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>