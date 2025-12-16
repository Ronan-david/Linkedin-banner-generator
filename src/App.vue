<script setup lang="ts">
  import { reactive, ref } from 'vue';
  import SkillSidebar from './components/SkillSidebar.vue';
  import BannerPreview from './components/BannerPreview.vue';
  import BaseModal from './components/BaseModal.vue';
  import type { BannerState } from './types.ts';
  
  // --- Déclarations Globales ---
  declare global {
    interface Window {
      html2canvas: any;
    }
  }
  
  // --- État ---
  const bannerState = reactive<BannerState>({
    backgroundColor: '#1E1E1E',
    title: 'Développeur Fullstack',
    subtitle: 'Expert en Vue.js & Modern Web',
    titleStyle: { fontSize: 42, color: '#ffffff', fontFamily: 'system-ui, sans-serif' },
    subtitleStyle: { fontSize: 20, color: '#cccccc', fontFamily: 'system-ui, sans-serif' },
    skills: []
  });
  
  // État pour la modale de résultat
  const isResultModalOpen = ref(false);
  const generatedImageSrc = ref('');
  const isGenerating = ref(false);
  
  // --- Logique de chargement (Vanilla JS) pour le playground ---
  const loadHtml2Canvas = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (window.html2canvas) return resolve();
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Erreur chargement script"));
      document.head.appendChild(script);
    });
  };
  
  const generatePreview = async () => {
    const element = document.getElementById('linkedin-banner');
    if (!element) return;
  
    try {
      isGenerating.value = true;
      await loadHtml2Canvas();
  
      const editBtn = element.querySelector('.edit-bg-btn') as HTMLElement;
      if (editBtn) editBtn.style.display = 'none';
  
      const canvas = await window.html2canvas(element, {
        scale: 1, 
        useCORS: true,
        backgroundColor: bannerState.backgroundColor,
        logging: false
      });
  
      if (editBtn) editBtn.style.display = 'flex';
  
      generatedImageSrc.value = canvas.toDataURL('image/png');
      isResultModalOpen.value = true;
  
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la génération.");
    } finally {
      isGenerating.value = false;
    }
  };
  
  const downloadImage = () => {
    if (!generatedImageSrc.value) return;
    
    const link = document.createElement('a');
    link.download = `linkedin-banner-${Date.now()}.png`;
    link.href = generatedImageSrc.value;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    isResultModalOpen.value = false;
  };
  </script>
  
  <template>
    <div class="app-layout">    
      <main class="main-content">
        <header class="top-bar">
          <h2>Générateur de Bannière LinkedIn</h2>
          <button 
            class="generate-btn" 
            @click="generatePreview" 
            :disabled="isGenerating"
          >
            {{ isGenerating ? 'Génération...' : 'Télécharger' }}
          </button>
        </header>
  
        <div class="workspace">
          <BannerPreview :state="bannerState" />
        </div>
  
        <BaseModal 
          :isOpen="isResultModalOpen" 
          title="Votre bannière est prête !" 
          @close="isResultModalOpen = false"
        >
          <div class="result-container">
            <p class="result-hint">Voici le rendu final. Si cela vous convient, téléchargez-le.</p>
            
            <div class="image-wrapper">
              <img :src="generatedImageSrc" alt="Bannière générée" class="preview-img" />
            </div>
  
            <div class="actions">
              <button class="secondary-btn" @click="isResultModalOpen = false">Fermer</button>
              <button class="primary-download-btn" @click="downloadImage">
                Télécharger l'image ⬇️
              </button>
            </div>
          </div>
        </BaseModal>
      </main>
  
      <SkillSidebar />
    </div>
  </template>
  
  <style scoped>
  .app-layout { display: flex; height: 100vh; flex-flow: column}
  .main-content { display: flex; flex-direction: column; }
  .top-bar { padding: 15px 40px; background: white; border-bottom: 1px solid #eee; display: flex; justify-content: center; align-items: center; gap: 10px; }
  .top-bar h2 { font-size: 1.2rem; margin: 0; }
  .workspace { display: flex; flex-direction: column; }
  
  /* Bouton Générer */
  .generate-btn {
    background: #0a66c2;
    color: white;
    border: none;
    padding: 10px 24px;
    border-radius: 24px;
    font-size: 0.95rem;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.2s;
  }
  .generate-btn:hover { background: #004182; }
  .generate-btn:disabled { background: #ccc; cursor: not-allowed; }
  
  /* --- Styles spécifiques à la Modale de Résultat --- */
  .result-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
  
  .result-hint {
    font-size: 0.9rem;
    color: #666;
    margin: 0;
    text-align: center;
  }
  
  .image-wrapper {
    width: 100%;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #eee;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    background: #f0f2f5; /* Pour voir la transparence si besoin */
  }
  
  .preview-img {
    width: 100%;
    height: auto;
    display: block;
  }
  
  .actions {
    display: flex;
    gap: 15px;
    width: 100%;
    justify-content: flex-end;
    border-top: 1px solid #eee;
    padding-top: 20px;
  }
  
  .secondary-btn {
    background: white;
    border: 1px solid #ccc;
    padding: 8px 16px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 500;
    color: #555;
  }
  .secondary-btn:hover { background: #f9f9f9; }
  
  .primary-download-btn {
    background: #057642; /* LinkedIn Green style for success action */
    color: white;
    border: none;
    padding: 8px 20px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .primary-download-btn:hover { background: #046236; }
  </style>