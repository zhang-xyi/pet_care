<script setup>
import { features } from "../data";
</script>

<template>
  <section class="experience" id="experience">
    <div class="section-inner experience-layout">
      <div class="photo-stack" aria-label="门店环境照片">
        <div class="photo-large">
          <img src="https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1000&q=82" alt="护理师温柔照顾宠物">
        </div>
        <div class="photo-small-wrap">
          <div class="photo-small">
            <img src="https://images.unsplash.com/photo-1541599468348-e96984315921?auto=format&fit=crop&w=700&q=82" alt="干净明亮的宠物护理空间">
          </div>
          <div class="photo-small">
            <img src="https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=700&q=82" alt="洗护后的宠物状态">
          </div>
        </div>
      </div>
      <div>
        <div class="section-head">
          <h2>每一步都看得见，也说得清</h2>
          <p>到店先做毛发、皮肤、耳道和情绪评估，再决定是否开结、是否低敏洗、是否需要休息间隔。</p>
        </div>
        <div class="feature-list">
          <div v-for="feature in features" :key="feature.step" class="feature">
            <div class="feature-icon">{{ feature.step }}</div>
            <div>
              <b>{{ feature.title }}</b>
              <span>{{ feature.description }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
