import { computed, defineComponent, h, ref, watchEffect } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { BUILD_BASE_DIR, DEPLOY_BASE_DIR, RELEASE_BASE_DIR, VELOCITY_BASE_DIR } from '../constants'

const products = {
  [BUILD_BASE_DIR]: { label: 'DevOps Build', link: `/${BUILD_BASE_DIR}/` },
  [DEPLOY_BASE_DIR]: { label: 'DevOps Deploy', link: `/${DEPLOY_BASE_DIR}/` },
  [RELEASE_BASE_DIR]: { label: 'DevOps Release', link: `/${RELEASE_BASE_DIR}/` },
  [VELOCITY_BASE_DIR]: { label: 'DevOps Velocity', link: `/${VELOCITY_BASE_DIR}/` }
}

const home = { label: 'DevOps Plugins', link: '/' }

export default defineComponent({
  name: 'ProductTitle',
  setup() {
    const route = useRoute()
    const { site } = useData()
    const titleElement = ref<HTMLElement>()
    const product = computed(() => {
      const path = route.path.startsWith(site.value.base)
        ? route.path.slice(site.value.base.length - 1)
        : route.path
      const directory = path.split('/')[1]
      const product = Object.entries(products).find(([key]) => key === directory)?.[1]
      if (!product) return home

      const productPath = path.slice(directory.length + 1).replace(/^\/|\/$/g, '')
      if (!productPath || productPath === 'index' || productPath === 'index.html') return home
      return product
    })

    watchEffect(() => {
      const titleLink = titleElement.value?.parentElement
      if (titleLink) titleLink.setAttribute('href', withBase(product.value.link))
    })

    return () => h('span', { ref: titleElement }, product.value.label)
  }
})
