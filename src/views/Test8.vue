<template>
<div>
	若要等待一个状态改变后的 DOM 更新完成，你可以使用 nextTick() 这个全局 API
	
</div>
</template>

<script>
import { nextTick } from 'vue'

export default {
  data() {
    return {
      txtVal:"--"
    }},

  methods: {
    increment() {
      this.count++
      nextTick(() => {
        // 访问更新后的 DOM
      })
    }
  }
}
</script>