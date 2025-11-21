import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useThemeStore = defineStore('theme', () => {
  // Estado
  const isDark = ref(false);

  // Ação (Explicit Action)
  const toggleTheme = () => {
    // 1. Alterna estado
    isDark.value = !isDark.value;

    // 2. Manipula o DOM (DevExtreme)
    const themeLink = document.getElementById('dx-theme') as HTMLLinkElement;
    
    if (themeLink) {
      const lightTheme = "https://cdn3.devexpress.com/jslib/23.1.6/css/dx.material.blue.light.css";
      const darkTheme = "https://cdn3.devexpress.com/jslib/23.1.6/css/dx.material.blue.dark.css";

      themeLink.href = isDark.value ? darkTheme : lightTheme;
      
      // Ajuste do body
      document.body.style.backgroundColor = isDark.value ? '#363640' : '#ffffff';
      document.body.style.color = isDark.value ? '#ffffff' : '#000000';
    }
  };

  return {
    isDark,
    toggleTheme
  };
});