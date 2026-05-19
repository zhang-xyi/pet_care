<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { environmentPoints, environmentSlides } from "../data";

const environmentIndex = ref(0);
let environmentTimer;

const trackStyle = computed(() => ({
  transform: `translateX(-${environmentIndex.value * 100}%)`
}));

function showEnvironmentSlide(index) {
  environmentIndex.value = (index + environmentSlides.length) % environmentSlides.length;
}

function startEnvironmentCarousel() {
  window.clearInterval(environmentTimer);
  environmentTimer = window.setInterval(() => {
    showEnvironmentSlide(environmentIndex.value + 1);
  }, 4600);
}

function goToSlide(index) {
  showEnvironmentSlide(index);
  startEnvironmentCarousel();
}

onMounted(startEnvironmentCarousel);

onBeforeUnmount(() => {
  window.clearInterval(environmentTimer);
});
</script>

<template>
  <section class="environment" id="environment">
    <div class="section-inner environment-shell">
      <div class="environment-copy">
        <div class="section-head">
          <h2>像精品会所一样干净，也像家一样放松</h2>
          <p>用 AI 绘制三处店内空间，呈现中国高端宠物洗护店的接待、透明洗护与护理休息区域。</p>
        </div>
        <ul class="environment-points">
          <li v-for="point in environmentPoints" :key="point.title">
            <b>{{ point.title }}</b>{{ point.description }}
          </li>
        </ul>
      </div>
      <div class="environment-carousel" aria-label="店内环境轮播图">
        <div class="environment-track" :style="trackStyle">
          <figure v-for="slide in environmentSlides" :key="slide.title" class="environment-slide">
            <img :src="slide.image" :alt="slide.alt">
            <figcaption class="environment-caption">
              <b>{{ slide.title }}</b>
              <span>{{ slide.description }}</span>
            </figcaption>
          </figure>
        </div>
        <button class="carousel-control prev" type="button" aria-label="上一张" @click="goToSlide(environmentIndex - 1)">‹</button>
        <button class="carousel-control next" type="button" aria-label="下一张" @click="goToSlide(environmentIndex + 1)">›</button>
        <div class="carousel-dots" aria-label="选择店内环境图片">
          <button
            v-for="(slide, index) in environmentSlides"
            :key="slide.title"
            class="carousel-dot"
            :class="{ active: index === environmentIndex }"
            type="button"
            :aria-label="`查看${slide.title}`"
            @click="goToSlide(index)"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>
