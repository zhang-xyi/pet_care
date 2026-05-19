<script setup>
import { navLinks } from "../data";
</script>

<template>
  <header class="site-header">
    <nav class="nav" aria-label="主导航">
      <a class="brand" href="#top" aria-label="爪爪清风首页">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M7.2 9.2c1 0 1.8-1.1 1.8-2.5S8.2 4.2 7.2 4.2 5.4 5.3 5.4 6.7s.8 2.5 1.8 2.5Zm9.6 0c1 0 1.8-1.1 1.8-2.5s-.8-2.5-1.8-2.5S15 5.3 15 6.7s.8 2.5 1.8 2.5ZM4.5 14c.9.4 2.3-.2 2.9-1.5.6-1.2.2-2.6-.7-3-.9-.5-2.2.2-2.8 1.4-.7 1.3-.4 2.7.6 3.1Zm15 0c.9-.4 1.3-1.8.6-3.1-.6-1.2-1.9-1.9-2.8-1.4-.9.4-1.3 1.8-.7 3 .6 1.3 2 1.9 2.9 1.5Zm-4.1 1.1c-.7-.8-1.2-1.6-2.2-1.9-.5-.2-1.9-.2-2.4 0-1 .3-1.5 1.1-2.2 1.9-.8.9-2.2 1.5-2 3 .2 1.2 1.4 1.8 2.5 1.5.9-.2 1.8-.7 2.9-.7s2 .5 2.9.7c1.1.3 2.3-.3 2.5-1.5.2-1.5-1.2-2.1-2-3Z" />
          </svg>
        </span>
        <span>爪爪清风宠物洗护</span>
      </a>
      <div class="nav-links">
        <a v-for="link in navLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
      </div>
      <div class="header-actions">
        <a class="phone" href="tel:400-880-6621">400-880-6621</a>
        <a class="btn" href="#booking">立即预约</a>
      </div>
    </nav>
  </header>
</template>
