 <template>
 <div class="chatContainer">
 <tool/>
 <member-list/>
</div>
</template>

<script>
import tool from './components/tool'
import memberList from './components/memberList'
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
  name: "index",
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
    components: {
    tool,
    memberList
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