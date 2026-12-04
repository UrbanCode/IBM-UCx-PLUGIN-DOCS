import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import ProductMenu from './ProductMenu.vue';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ProductMenu', ProductMenu);
  }
} satisfies Theme;
