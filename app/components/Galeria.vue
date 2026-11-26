<script setup lang="ts">
const props = defineProps<{ images: { src: string; alt: string }[]; hero?: boolean; tall?: boolean }>()

const asset = useAsset()
const dialog = ref<HTMLDialogElement>()
const current = ref(0)
const image = computed(() => props.images[current.value]!)

const open = (index: number) => {
  current.value = index
  dialog.value?.showModal()
}

const close = () => dialog.value?.close()

const move = (step: number) => {
  current.value = (current.value + step + props.images.length) % props.images.length
}

const onKey = (event: KeyboardEvent) => {
  if (event.key === 'ArrowRight') move(1)
  if (event.key === 'ArrowLeft') move(-1)
}

const onBackdrop = (event: MouseEvent) => {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <div class="thumbs" :class="{ hero, tall }">
    <button
      v-for="(img, i) in images"
      :key="img.src"
      type="button"
      class="thumb"
      :aria-label="`Ampliar: ${img.alt}`"
      @click="open(i)"
    >
      <img :src="asset(img.src)" :alt="img.alt" loading="lazy">
    </button>
  </div>
  <dialog ref="dialog" class="lightbox" aria-label="Imagem em tela cheia" @keydown="onKey" @click="onBackdrop">
    <figure>
      <img :src="asset(image.src)" :alt="image.alt">
      <figcaption>{{ image.alt }} ({{ current + 1 }} de {{ images.length }})</figcaption>
    </figure>
    <button type="button" class="lb-button lb-close" aria-label="Fechar" @click="close"><Icone name="fechar" /></button>
    <template v-if="images.length > 1">
      <button type="button" class="lb-button lb-prev" aria-label="Imagem anterior" @click="move(-1)"><Icone name="anterior" /></button>
      <button type="button" class="lb-button lb-next" aria-label="Próxima imagem" @click="move(1)"><Icone name="proxima" /></button>
    </template>
  </dialog>
</template>
