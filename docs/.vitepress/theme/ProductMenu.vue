<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import type { DefaultTheme } from 'vitepress/theme';
import VPNavBarMenuGroup from 'vitepress/dist/client/theme-default/components/VPNavBarMenuGroup.vue';
import VPNavScreenMenuGroup from 'vitepress/dist/client/theme-default/components/VPNavScreenMenuGroup.vue';

const props = defineProps<{
  items: DefaultTheme.NavItemWithLink[];
  screenMenu?: boolean;
}>();

const { page } = useData();
const menu = computed(() => ({
  text: props.items.find((item) =>
    page.value.relativePath.startsWith(`${item.link.split('/')[1]}/`)
  )?.text ?? 'Product',
  items: props.items
}));
</script>

<template>
  <VPNavScreenMenuGroup
    v-if="screenMenu"
    :text="menu.text"
    :items="menu.items"
  />
  <VPNavBarMenuGroup v-else :item="menu" />
</template>
