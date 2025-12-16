<script setup lang="ts">
    defineProps<{
      isOpen: boolean;
      title: string;
    }>();
    
    const emit = defineEmits(['close']);
    </script>
    
    <template>
      <Teleport to="body">
        <div v-if="isOpen" class="modal-backdrop" @click.self="emit('close')">
          <div class="modal-content">
            <header class="modal-header">
              <h3>{{ title }}</h3>
              <button class="close-btn" @click="emit('close')">&times;</button>
            </header>
            <div class="modal-body">
              <slot></slot>
            </div>
          </div>
        </div>
      </Teleport>
    </template>
    
    <style scoped>
    .modal-backdrop {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      backdrop-filter: blur(2px);
    }
    
    .modal-content {
      background: white;
      border-radius: 12px;
      width: 90%;
      max-width: 400px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      overflow: hidden;
      animation: slideUp 0.3s ease-out;
    }
    
    .modal-header {
      padding: 16px 20px;
      border-bottom: 1px solid #eee;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .modal-body {
      padding: 20px;
    }
    
    .modal-footer {
      padding: 12px 20px;
      background: #f9f9f9;
      text-align: right;
    }
    
    .close-btn {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #666;
    }
    
    .primary-btn {
      background: #0073b1; /* LinkedIn Blue */
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
    }
    
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    </style>