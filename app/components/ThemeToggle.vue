<script setup lang="ts">
type Mode = 'auto' | 'light' | 'dark'

const mode = ref<Mode>('auto')

const apply = (value: Mode) => {
  mode.value = value
  const root = document.documentElement
  if (value === 'auto') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', value)
  try {
    if (value === 'auto') localStorage.removeItem('theme')
    else localStorage.setItem('theme', value)
  } catch {}
}

onMounted(() => {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') mode.value = saved
  } catch {}
})

const options: { id: Mode; label: string; icon: 'monitor' | 'sol' | 'lua' }[] = [
  { id: 'auto', label: 'Automático', icon: 'monitor' },
  { id: 'light', label: 'Claro', icon: 'sol' },
  { id: 'dark', label: 'Escuro', icon: 'lua' }
]
</script>

<template>
  <div class="theme" role="group" aria-label="Tema">
    <button
      v-for="o in options"
      :key="o.id"
      type="button"
      :aria-pressed="mode === o.id"
      :aria-label="`Tema ${o.label.toLowerCase()}`"
      :title="o.label"
      @click="apply(o.id)"
    >
      <Icone :name="o.icon" />
    </button>
  </div>
</template>
