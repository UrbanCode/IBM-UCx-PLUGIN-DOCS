import DefaultTheme from 'vitepress/theme'
import { defineComponent, h } from 'vue'
import ProductTitle from './ProductTitle'

export default {
  extends: DefaultTheme,
  Layout: defineComponent({
    setup() {
      return () => h(DefaultTheme.Layout, null, {
        'nav-bar-title-before': () => h(ProductTitle)
      })
    }
  })
}
