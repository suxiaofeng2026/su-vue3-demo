<template>
<div>
<h1>watch - 侦听器</h1>
    <input type="text" v-model="keywords" />


    <h1>watch - 侦听器</h1>
    <p>count1: {{data.count1}}</p>
    <p>count2: {{data.count2}}</p>
    <button @click="stopAll">Stop All</button>

     <h1>watchEffect - 侦听器</h1>
    <p>{{data.count}}</p>
    <button @click="stop">手动关闭侦听器</button>
</div>
</template>

<script>
import {
    onMounted,
    ref,
    reactive,
    watch,
    watchEffect
} from "vue";
export default {
    name: "Watch",
    setup() {
      // mounted
    onMounted(() => {
      console.log('Component is mounted!')
    })


       let keywords = ref("111");
        // 侦听单个数据源
        watch(keywords, (newValue, oldValue) => {
            console.log(newValue, oldValue)
        });

        const data = reactive({
            count1: 0,
            count2: 0,
            count: 1,
            num: 1
        });

        const stop = watchEffect(() => console.log(`侦听器：${data.count}`));
        setInterval(() => {
            data.count++;
        }, 1000);

        // 侦听单个数据源
        const stop1 = watch(data, () =>
            console.log("watch1", data.count1, data.count2)
        );
        // 侦听多个数据源
        const stop2 = watch([data], () => {
            console.log("watch2", data.count1, data.count2);
        });
        setInterval(() => {
            data.count1++;
        }, 1000);
        return {
          keywords,
            data,
            stop,
            stopAll: () => {
                stop1();
                stop2();
            },
        };
    },
};
</script>