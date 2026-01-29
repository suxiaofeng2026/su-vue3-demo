 <template>
 <div>
   <pre>
setUp的执行时机
beforeCreate 表示data 中的数据还没有初始化，是不可以使用的
Created : data已经被初始化了，可以使用
setUp在beforeCreate 和 Created 这两个函数之间,setUp中不可以去调用methods中的方法了。。
   </pre>

   <pre>
setUp函数只能够数据同步的，不能够是异步的哈。
就是说你不能够这样操作
async setup(){
  
},
这样会导致界面空白哈
   </pre>
    {{ message }}
    获取的参数：{{id}}
    <el-button type="primary" @click="changeMessage">修改</el-button>
    <el-button type="primary" @click="changeMessageC">methods修改</el-button>
    <el-button type="primary" @click="go">跳转</el-button>
     <el-button type="primary" @click="changeMessageB">methods调用setup中的方法</el-button>
  </div>
</template>

<script>
import {
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
  onRenderTracked,
  onRenderTriggered,
  ref,
  getCurrentInstance
} from 'vue';
import { useRouter } from 'vue-router'
export default {
  name: "temp",
  setup() {
    const { ctx } = getCurrentInstance();

    const router = useRouter();
    const id=ref(0);
    let message = ref("你好");

    const changeMessage = () => {
      message.value = "hello";
    }

    onBeforeMount(() => {
         console.dir(router.currentRoute.value.query.id);
      console.log("挂载前");
    })
    onMounted(() => {
      id.value=  router.currentRoute.value.query.id;

      console.log("挂载");
    })
    onBeforeUpdate(() => {
      console.log("更新前");
    })
    onUpdated(() => {
      console.log("更新");
    })
    onBeforeUnmount(() => {
      console.log("销毁前");
    })
    onUnmounted(() => {
      console.log("销毁");
    })

    onRenderTracked(() => {
      console.log("onRenderTracked");
    })

    onRenderTriggered(() => {
      console.log("onRenderTriggered");
    })

   

    const go = () => {


        console.log(ctx)
       
        router.push({
        path: "/test1"
      })
    //   ctx.$router.push({
    //     path: "/test1"
    //   })
    }

    return {
      id,
      message,
      changeMessage,
      go
    }
  },
  methods: {
    changeMessageB(){
      this.changeMessage()
    },
    changeMessageC() {  // 方式二
      this.message = "helloC"
    }
  }
}
</script>