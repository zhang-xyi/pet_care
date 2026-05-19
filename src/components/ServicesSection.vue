<script setup>
import { services } from "../data";
</script>

<template>
  <section class="services" id="services">
    <div class="section-inner">
      <div class="section-head">
        <h2>从基础清洁到精致造型，一次到位</h2>
        <p>按宠物体型、毛量、皮肤状态和情绪耐受度安排护理节奏，温柔但不拖沓。</p>
      </div>
      <div class="service-grid">
        <article v-for="service in services" :key="service.title" class="service-card">
          <div>
            <div class="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path :d="service.icon" />
              </svg>
            </div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
          </div>
          <div class="price-row">
            <strong>{{ service.price }}</strong>
            <span>{{ service.meta }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
