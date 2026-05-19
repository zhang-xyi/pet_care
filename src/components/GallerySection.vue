<script setup>
import { galleryItems } from "../data";
</script>

<template>
  <section class="gallery" id="gallery">
    <div class="section-inner">
      <div class="section-head">
        <h2>洗完不是“变样”，是回到舒服的样子</h2>
        <p>护理完成后会拍摄定妆照，方便主人记录毛发状态和造型周期。</p>
      </div>
      <div class="gallery-grid">
        <div
          v-for="item in galleryItems"
          :key="item.label"
          class="gallery-item"
          :class="item.className"
        >
          <img :src="item.image" :alt="item.alt">
          <span class="gallery-label">{{ item.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
