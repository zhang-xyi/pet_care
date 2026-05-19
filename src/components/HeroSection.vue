<script setup>
import { stats } from "../data";
</script>

<template>
  <section class="hero" id="top">
    <div class="hero-inner">
      <div class="hero-copy">
        <div class="eyebrow">一宠一巾一消毒 · 透明护理区</div>
        <h1>让每只小可爱<br>干净、松软、放心回家</h1>
        <p>专注猫狗洗护、美容造型、皮毛护理和基础健康观察。预约制到店，减少等待和交叉接触。</p>
        <div class="hero-actions">
          <a class="btn" href="#booking">预约洗护</a>
          <a class="btn secondary" href="#pricing">查看价目</a>
        </div>
      </div>
      <div class="hero-strip" aria-label="门店数据">
        <div v-for="stat in stats" :key="stat.label" class="stat">
          <strong>{{ stat.value }}</strong>
          <span>{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
