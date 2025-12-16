<script setup lang="ts">
    import { ref } from 'vue';
    import type { BannerState, SkillIcon } from './types.ts';
    import BaseModal from './BaseModal.vue';
    
    const props = defineProps<{
      state: BannerState
    }>();
    
    // --- Logique des Modales ---
    const isBgModalOpen = ref(false);
    const isTextModalOpen = ref(false);
    
    // --- Logique du Drag & Drop ---
    const onDrop = (event: DragEvent) => {
      const data = event.dataTransfer?.getData('application/json');
      if (data) {
        const skill = JSON.parse(data) as SkillIcon;
        // On évite les doublons par ID
        if (!props.state.skills.find(s => s.id === skill.id)) {
          props.state.skills.push(skill);
        }
      }
    };
    
    const removeSkill = (index: number) => {
      props.state.skills.splice(index, 1);
    };
    </script>
    
    <template>
      <div class="banner-wrapper">
        <div 
          id="linkedin-banner" 
          class="banner" 
          :style="{ backgroundColor: state.backgroundColor }"
        >
          
          <button class="edit-bg-btn" @click="isBgModalOpen = true" title="Changer le fond">
            🎨
          </button>
    
          <div class="banner-content">
            
            <div class="text-area" @click="isTextModalOpen = true">
              <div class="hover-hint">Cliquez pour éditer le texte</div>
              <h1 :style="{ 
                color: state.titleStyle.color, 
                fontSize: state.titleStyle.fontSize + 'px',
                fontFamily: state.titleStyle.fontFamily
              }">
                {{ state.title }}
              </h1>
              <h2 :style="{ 
                color: state.subtitleStyle.color, 
                fontSize: state.subtitleStyle.fontSize + 'px',
                fontFamily: state.subtitleStyle.fontFamily
              }">
                {{ state.subtitle }}
              </h2>
            </div>
    
            <div 
              class="skills-area" 
              @dragover.prevent 
              @drop="onDrop"
              :class="{ 'is-empty': state.skills.length === 0 }"
            >
              <p v-if="state.skills.length === 0" class="placeholder">
                Déposez vos compétences ici
              </p>
              <div v-else class="skills-container">
                <div v-for="(skill, idx) in state.skills" :key="skill.id" class="skill-badge" :style="{background: skill.color}">
                  {{ skill.name }}
                  <span class="remove" @click.stop="removeSkill(idx)">×</span>
                </div>
              </div>
            </div>
    
          </div>
        </div>
    
        <BaseModal :isOpen="isBgModalOpen" title="Couleur de fond" @close="isBgModalOpen = false">
          <div class="form-group">
            <label>Sélectionnez une couleur</label>
            <div class="color-picker-wrapper">
              <input type="color" v-model="state.backgroundColor">
              <span>{{ state.backgroundColor }}</span>
            </div>
          </div>
        </BaseModal>
    
        <BaseModal :isOpen="isTextModalOpen" title="Personnalisation Texte" @close="isTextModalOpen = false">
          <h4>Titre Principal</h4>
          <div class="form-row">
            <label>Texte</label>
            <input type="text" v-model="state.title" class="input-text">
          </div>
          <div class="form-row three-cols">
            <input type="number" v-model="state.titleStyle.fontSize" title="Taille (px)">
            <input type="color" v-model="state.titleStyle.color" title="Couleur">
            <select v-model="state.titleStyle.fontFamily">
              <option value="Arial, sans-serif">Arial</option>
              <option value="'Courier New', monospace">Courier</option>
              <option value="'Georgia', serif">Georgia</option>
              <option value="system-ui, sans-serif">System UI</option>
            </select>
          </div>
    
          <hr class="separator"/>
    
          <h4>Sous-titre</h4>
          <div class="form-row">
            <label>Texte</label>
            <input type="text" v-model="state.subtitle" class="input-text">
          </div>
          <div class="form-row three-cols">
            <input type="number" v-model="state.subtitleStyle.fontSize" title="Taille (px)">
            <input type="color" v-model="state.subtitleStyle.color" title="Couleur">
            <select v-model="state.subtitleStyle.fontFamily">
              <option value="Arial, sans-serif">Arial</option>
              <option value="'Courier New', monospace">Courier</option>
              <option value="'Georgia', serif">Georgia</option>
              <option value="system-ui, sans-serif">System UI</option>
            </select>
          </div>
        </BaseModal>
      </div>
    </template>
    
    <style scoped>
    .banner-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      background: #f0f2f5;
      padding: 20px;
      position: relative;
      width: 100%;
    }
    
    .banner {
      box-shadow: 0 15px 40px rgba(0,0,0,0.1);
      position: relative;
      display: flex;
      overflow: hidden;
      transition: background-color 0.3s;
    }
    
    .edit-bg-btn {
      position: absolute;
      top: 10px; left: 10px;
      background: white;
      border: none;
      width: 32px; height: 32px;
      border-radius: 50%;
      cursor: pointer;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      z-index: 10;
      display: flex; align-items: center; justify-content: center;
    }
    
    .banner-content {
      display: flex;
      width: 100%;
      height: 100%;
    }
    
    /* Zone Gauche */
    .text-area {
      flex: 2;
      padding: 40px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      position: relative;
      cursor: pointer;
      border: 2px solid transparent;
    }
    
    .text-area:hover {
      background: rgba(255,255,255,0.1);
      border: 2px dashed rgba(255,255,255,0.3);
    }
    
    .hover-hint {
      position: absolute;
      top: 10px; left: 10px;
      font-size: 0.7rem;
      background: rgba(0,0,0,0.6);
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      opacity: 0;
      transition: opacity 0.2s;
    }
    .text-area:hover .hover-hint { opacity: 1; }
    
    h1 { margin: 0 0 10px 0; line-height: 1.2; font-weight: 800; }
    h2 { margin: 0; line-height: 1.4; font-weight: 400; opacity: 0.9; }
    
    .skills-area {
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(5px);
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-left: 1px solid rgba(255,255,255,0.2);
      transition: background 0.2s;
    }
    
    .skills-area.is-empty {
      border: 2px dashed rgba(255,255,255,0.3);
      margin: 20px;
      border-radius: 8px;
      background: transparent;
    }
    
    .placeholder {
      color: rgba(255,255,255,0.7);
      font-size: 0.9rem;
      pointer-events: none;
    }
    
    .skills-container {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
      align-content: center;
    }
    
    .skill-badge {
      color: white;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-family: system-ui, sans-serif;
      font-weight: 600;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: default;
    }
    
    .remove {
      cursor: pointer;
      opacity: 0.7;
      font-size: 1.1em;
    }
    .remove:hover { opacity: 1; }
    
    /* Form Styles dans la modale */
    .form-group { margin-bottom: 15px; }
    .form-row { margin-bottom: 15px; }
    .three-cols { display: grid; grid-template-columns: 1fr 50px 1fr; gap: 10px; }
    .input-text { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
    input[type="color"] { border: none; width: 100%; height: 38px; cursor: pointer; }
    input[type="number"], select { padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
    .separator { margin: 20px 0; border: 0; border-top: 1px solid #eee; }
    .color-picker-wrapper { display: flex; align-items: center; gap: 10px; }
    </style>