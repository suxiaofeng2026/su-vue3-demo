<template>
  <div class="container">
    <button @click="add">{{ data.count }}</button>
  </div>
</template>


<script>
import { reactive,onMounted } from "vue";
import { useStore } from "vuex";
export default {
  setup() {
    let store = useStore();
    let data = reactive({
      count: 0,
    });
    onMounted(() => {
      store.dispatch("addCount");
      data.count=store.getters.getCount;
    });
    let add = () => {
      store.dispatch("addCount");
      data.count = data.count = store.getters.getCount;
    };
    return {
      data,
      add,
    };
  },
};
</script>
