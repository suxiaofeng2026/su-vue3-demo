<template>
  <div>
  Title:{{title}}
  <div @click="resetTitle">点击改变title</div>
  <input type="text" v-model="title" />
  </div>
</template>
<script>
import setupA from'./setup/a';
import {getCurrentInstance,onMounted} from 'vue'
console.log(setupA.setup())
export default {
  setup() {
    console.log(setupA)
    console.log(getCurrentInstance())
    const {appContext}=getCurrentInstance()
    
    let{ title, resetTitle } = setupA.setup();
    const getInfo=()=>{
      appContext.config.globalProperties.$axios({
          url:"http://www.baidu.com",
          method:'get',
          params:{id:123,name:"join"}
        }).then(res=>{
          console.log(res)
        })
        
    }
    onMounted(()=>{
       console.log("============")
       getInfo()
    })



     return { title, resetTitle };
  }
};
</script>
