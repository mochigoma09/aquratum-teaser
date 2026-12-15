<script setup>
import DepthTelemetry from './components/DepthTelemetry.vue'
import GlobalHeader from './components/GlobalHeader.vue'
import FooterSection from './components/FooterSection.vue'
import NextLivePill from './components/NextLivePill.vue'
import IntroLoader from './components/IntroLoader.vue'

function handleContextMenu(event) {
  if (event.target instanceof Element && event.target.closest('img.protected-photo')) {
    event.preventDefault()
  }
}
</script>

<template>
  <div
    class="min-h-screen flex flex-col relative text-[var(--fg-primary)]"
    @contextmenu="handleContextMenu"
  >
    <DepthTelemetry />
    <GlobalHeader />
    <main class="relative z-10 flex-1 pt-14 sm:pt-16">
      <router-view v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </router-view>
    </main>
    <FooterSection />
    <NextLivePill />
    <IntroLoader />
  </div>
</template>
