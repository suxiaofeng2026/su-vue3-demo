<template>
  <div>
    <el-button @click="resetList">重置list</el-button>
    <div v-for="item in list" :key="item">
      {{item}}
    </div>
   <el-row class="mb-4">
    <el-button @click="handleTab">弹框</el-button>
    <el-button @click="openMessage" >methods</el-button>
    <el-button @click="openMessage2" type="success">全局引用弹框</el-button>
    <el-button type="info">Info</el-button>
    <el-button type="warning">Warning</el-button>
    <el-button type="danger">Danger</el-button>
    <el-button>中文</el-button>
  </el-row>

  <el-row class="mb-4">
    <el-button plain>Plain</el-button>
    <el-button type="primary" plain>Primary</el-button>
    <el-button type="success" plain>Success</el-button>
    <el-button type="info" plain>Info</el-button>
    <el-button type="warning" plain>Warning</el-button>
    <el-button type="danger" plain>Danger</el-button>
  </el-row>

  <el-row class="mb-4">
    <el-button round>Round</el-button>
    <el-button type="primary" round>Primary</el-button>
    <el-button type="success" round>Success</el-button>
    <el-button type="info" round>Info</el-button>
    <el-button type="warning" round>Warning</el-button>
    <el-button type="danger" round>Danger</el-button>
  </el-row>

  <el-row>
    <el-button :icon="icon" circle />
    <el-button type="primary" :icon="iconName" circle />
    <!-- <el-button type="success" :icon="Check" circle />
    <el-button type="info" :icon="Message" circle />
    <el-button type="warning" :icon="Star" circle />
    <el-button type="danger" :icon="Delete" circle /> -->
  </el-row>
  </div>
</template>

<script>

import {   onMounted,getCurrentInstance  } from "vue";
import {
  
  // Check,
  // Delete,
  Edit,
  // Message,
  Search,
  // Star,
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
export default {

  setup() {
    const {appContext}=getCurrentInstance()
    // const checked1 = ref(false)
    // const checked2 = ref(true)
    const iconName = Edit
    onMounted(() => {
      console.log("123");
    });

    const handleTab=()=>{
     ElMessage('按需引入的弹框')
    }
    const openMessage2=()=>{
      console.log(appContext)
      appContext.config.globalProperties.$message.success('全局引用弹框')
    }
    return { iconName,handleTab,openMessage2  };
  },
  data () {
    return {
    icon:Search,
     list:["aaa","bbb","ccc"]
    }
  },
  methods: {
    openMessage(){
      this.$message('this is a message.')
    },
    resetList(){
      this.list=["111","222","333"]
    },
    updateFilters () { 
      console.log("我是methods中的方法")
     }
  },
  mounted () {
    this.updateFilters() 
  }
};
</script>
