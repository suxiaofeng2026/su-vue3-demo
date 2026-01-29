 <template>
 <div :class="theme">
 
     <span  v-for="item in themeList" :key="item" @click="changeTheme(item)" style="padding:10px;">
       {{item}}
     </span>
    <div class="newsList">
   <ul>
     <li  v-for="item in list" :key="item">
       {{item}}
     </li>
   </ul>
<div style="background-color:green;padding:10px;">
     <span style="background-color:white;display:inline-block;margin-right:5px;">
     <img src="/img/baidu.png" alt="">
   </span>

    <span style="background-color:white;display:inline-block;width:500px;height:218px;overflow: hidden;">
     <img src="/img/baidu.png" style="margin-left:-10px; margin-top:-20px;" alt="">
   </span>
</div>

  </div>
 </div>

</template>

<script>
export default {
  data () {
    return {
      theme:"default",
     list:["aaa","bbb","ccc"],
     themeList:['default','theme1','theme2']
    }
  },
  methods: {
    changeTheme(val) {  // 方式二
      this.theme = val
    }
  }
}
</script>