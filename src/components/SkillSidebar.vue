<script setup lang="ts">
    import { ref } from 'vue';
    import type { SkillIcon } from './types.ts';
    
    const availableSkills = ref<SkillIcon[]>([
      { id: 'python', name: 'Python', color: '#3776AB' },
      { id: 'vue', name: 'Vue.js', color: '#4FC08D' },
      { id: 'react', name: 'React', color: '#61DAFB' },
      { id: 'ts', name: 'TypeScript', color: '#3178C6' },
      { id: 'js', name: 'JavaScript', color: '#F7DF1E' },
      { id: 'docker', name: 'Docker', color: '#2496ED' },
    ]);
    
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
        <div class="skills-grid">
          <div 
            v-for="skill in availableSkills" 
            :key="skill.id" 
            class="skill-item"
            draggable="true"
            @dragstart="onDragStart($event, skill)"
            :style="{ borderColor: skill.color }"
          >
            <span class="dot" :style="{ background: skill.color }"></span>
            {{ skill.name }}
          </div>
        </div>
      </aside>
    </template>
    
    <style scoped>
    .sidebar {
      width: 100%;
      background: #fff;
      border-right: 1px solid #eee;
      margin: 10px;
    
      box-sizing: border-box;
      text-align: center;
    }
    
    h3 { margin-top: 0; margin-bottom: 10px; font-size: 1.1rem; }
    
    .skills-grid {
      display: flex;
      flex-direction: row;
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
      transition: all 0.2s;
    }
    
    .skill-item:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
    }
    
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    </style>