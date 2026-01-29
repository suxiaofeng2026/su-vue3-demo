<template>
  <router-view />
</template>
<script >
import { provide } from "vue";
provide("abc", "我在app.vue中");
export default {
  mounted(){},
  methods: {
    // changeMessageC() {  // 方式二
    //   this.message = "helloC"
    // }
  }
  }
</script>

<style lang="less">
@import "./less/main.less";
</style>
