<template>
  <div>
    计算属性：{{ computeCount }}
    <button @click="addData">Click me</button>
    调用全局
    <button @click="openAxios">Click me</button>
    <button @click="openAxios2">自定义axios</button>
    <base-layout>
      <template v-slot:header>
        <h1>Here might be a page title</h1>
      </template>
      <template v-slot:default>
        <p>A paragraph for the main content.</p>
        <p>And another one.</p>
      </template>
      <template v-slot:footer>
        <!-- <p>Here's some contact info</p> -->
      </template>
    </base-layout>
  </div>
</template>

<script>
import { reactive, onMounted, computed ,getCurrentInstance } from "vue";
import {getData} from "@/api/api"
import baseLayout from "@/components/layout.vue";
export default {
  components: {
    baseLayout,
  },
  //setup函数只会在组件初始化的时候执行一次；
  setup() {
    const { proxy } = getCurrentInstance()
    const list = reactive({
      books: [
        "Vue 2 - Advanced Guide",
        "Vue 3 - Basic Guide",
        "Vue 4 - The Mystery",
      ],
    });
    const openAxios=()=>{
      proxy.$axios.get('http:///www.baidu.com')
    }

    const openAxios2=()=>{
      console.log("---------")
      getData({"aa":"bb"})
    }

    const addData=()=> {
      return list.books.push("aaaaa")
    }
    // watch(
    //   () => book.name,
    //   () => {
    //     //通过一个函数返回要监听的属性
    //     console.log("书名改变了");
    //   }
    // );
    //computed
    const computeCount = computed(() => list.books.length); //使用computed记得需要引入，这也是刚接触3.0容易忘记的事情

    onMounted(() => {
      console.log("123");
    });

    // 监听count

    // watch(count, (newVal, oldVal) => {
    //   console.log("newVal:", newVal);
    //   console.log("oldVal:", oldVal);
    // });

    // watch(count, (newValue, oldValue) => { //直接监听
    // 	console.log("count改变了");
    // });

    // // 监听多个属性值
    // watch(['count', 'name'], (newVal, oldVal) => {
    //     console.log('newVal:', newVal) // 数组
    //     console.log('oldVal:', oldVal) // 数组
    // })

    return { computeCount ,addData,openAxios,openAxios2};
  },
};
</script>
