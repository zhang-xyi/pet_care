<script setup>
import SiteHeader from "./components/SiteHeader.vue";
import HeroSection from "./components/HeroSection.vue";
import ServicesSection from "./components/ServicesSection.vue";
import ExperienceSection from "./components/ExperienceSection.vue";
import EnvironmentSection from "./components/EnvironmentSection.vue";
import PricingSection from "./components/PricingSection.vue";
import GallerySection from "./components/GallerySection.vue";
import BookingSection from "./components/BookingSection.vue";
import SiteFooter from "./components/SiteFooter.vue";
import ToastMessage from "./components/ToastMessage.vue";
import { ref } from "vue";

const showToast = ref(false);
let toastTimer;

function handleBookingSubmit() {
  showToast.value = true;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    showToast.value = false;
  }, 3200);
}
</script>

<template>
  <SiteHeader />
  <HeroSection />
  <main>
    <ServicesSection />
    <ExperienceSection />
    <EnvironmentSection />
    <PricingSection />
    <GallerySection />
    <BookingSection @booking-submit="handleBookingSubmit" />
  </main>
  <SiteFooter />
  <ToastMessage :show="showToast">
    预约已收到，我们会在 30 分钟内联系你确认时段。
  </ToastMessage>
</template>
