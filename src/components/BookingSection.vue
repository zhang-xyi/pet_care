<script setup>
import { computed, reactive } from "vue";
import { petOptions, reviews, serviceOptions, timeOptions } from "../data";

const emit = defineEmits(["booking-submit"]);

const initialForm = {
  name: "",
  phone: "",
  pet: "",
  service: "",
  date: "",
  time: "",
  note: ""
};

const form = reactive({ ...initialForm });

const minDate = computed(() => {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
});

function handleSubmit() {
  Object.assign(form, initialForm);
  emit("booking-submit");
}
</script>

<template>
  <section class="booking" id="booking">
    <div class="section-inner booking-layout">
      <div>
        <div class="section-head">
          <h2>预约前告诉我们它的小习惯</h2>
          <p>怕吹风、怕陌生人、容易炸毛、皮肤敏感，都可以提前写上。越了解它，护理越顺。</p>
        </div>
        <div class="testimonial-grid">
          <article v-for="review in reviews" :key="review.author" class="review">
            <div class="stars">★★★★★</div>
            <p>{{ review.body }}</p>
            <b>{{ review.author }}</b>
          </article>
        </div>
      </div>
      <div class="booking-panel">
        <form @submit.prevent="handleSubmit">
          <label>主人姓名
            <input v-model="form.name" name="name" type="text" placeholder="例如：陈小姐" required>
          </label>
          <label>联系电话
            <input v-model="form.phone" name="phone" type="tel" placeholder="手机号码" required>
          </label>
          <label>宠物类型
            <select v-model="form.pet" name="pet" required>
              <option value="">请选择</option>
              <option v-for="option in petOptions" :key="option">{{ option }}</option>
            </select>
          </label>
          <label>预约项目
            <select v-model="form.service" name="service" required>
              <option value="">请选择</option>
              <option v-for="option in serviceOptions" :key="option">{{ option }}</option>
            </select>
          </label>
          <label>预约日期
            <input v-model="form.date" name="date" type="date" :min="minDate" required>
          </label>
          <label>到店时间
            <select v-model="form.time" name="time" required>
              <option value="">请选择</option>
              <option v-for="option in timeOptions" :key="option">{{ option }}</option>
            </select>
          </label>
          <label class="full">宠物情况备注
            <textarea v-model="form.note" name="note" placeholder="例如：怕吹风、有皮肤敏感、近期打过疫苗、毛结较多"></textarea>
          </label>
          <button class="btn full" type="submit">提交预约</button>
        </form>
        <p class="form-note">提交后页面会模拟预约确认。实际接入时可连接表单、微信或门店系统。</p>
      </div>
    </div>
  </section>
</template>
