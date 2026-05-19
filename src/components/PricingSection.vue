<script setup>
import { pricingRows } from "../data";
</script>

<template>
  <section class="pricing" id="pricing">
    <div class="section-inner">
      <div class="section-head">
        <h2>清晰价格，按体型和服务计费</h2>
        <p>严重打结、攻击风险、特殊护理会提前沟通确认，不临时加价。</p>
      </div>
      <div class="price-table">
        <div class="price-line head">
          <span>项目</span>
          <span>小型犬/猫</span>
          <span>中型犬</span>
          <span>大型犬</span>
        </div>
        <div v-for="row in pricingRows" :key="row.item" class="price-line">
          <b>{{ row.item }}</b>
          <span>{{ row.detail }}</span>
          <span class="amount">{{ row.small }}</span>
          <span class="amount">{{ row.large }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
