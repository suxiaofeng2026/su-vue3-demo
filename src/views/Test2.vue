<template>
  <div>
   
    <div :class="{ shake: noActivated }">
      {{ nextNum }}
    <button @click="noActivated = !noActivated">Click me</button>
    <span v-if="noActivated">Oh no!</span>
<div id="list-demo">
      <button @click="add">Add</button>
  <button @click="remove">Remove</button>
  <transition-group name="list" tag="p">
    <span v-for="item in items" :key="'zz'+item" class="list-item">
      {{ item }}
    </span>
  </transition-group>

  {{ a }}
</div>

<teleport to="body">
  <div>内容添加到body中成为body的下级节点</div>
</teleport>
<teleport to="#list">
  <div>内容添加到id为list中</div>
</teleport>
  </div>
  </div>
</template>
<script>
// 定义响应式数据的 （ref.value）
// 调用reative函数 并传入对象数据
// toRefs 函数
// 作用：对响应式数据进行解构 ，这样写可以保留响应式； 在模板中可以少写一个对象名
import { onMounted,reactive, inject,ref,toRefs } from "vue";
export default {
  setup() {


    let noActivated=ref(false) 
    const abc = inject("abc");
     let nextNum = ref('10') 
    const items = reactive([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    
    const obj=reactive({a:"22",c:"dd",d:"aaaddd"})
    onMounted(() => {
      console.log("123");
      console.log(abc);
    })

    const randomIndex=()=> {
      return Math.floor(Math.random() * items.length)
    }
    const add=()=>{
      items.splice(randomIndex(), 0, nextNum.value++)
    }
    const remove=()=>{
      items.splice(randomIndex(), 1)
    }
    return {  items, noActivated,randomIndex ,add,remove,...toRefs(obj),nextNum};
  },
};
</script>
<style>
.list-item {
  display: inline-block;
  margin-right: 10px;
}
.list-enter-active,
.list-leave-active {
  transition: all 1s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}
.shake {
  animation: shake 0.82s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  perspective: 1000px;
}
@keyframes shake {
  10%,
  90% {
    transform: translate3d(-1px, 0, 0);
  }
  20%,
  80% {
    transform: translate3d(2px, 0, 0);
  }
  30%,
  50%,
  70% {
    transform: translate3d(-4px, 0, 0);
  }
  40%,
  60% {
    transform: translate3d(4px, 0, 0);
  }
}
</style>