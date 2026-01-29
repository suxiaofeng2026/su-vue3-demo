<template>
  <div class="home">
    <table style="width: 100%" border="1" align="left">
      <tbody>
        <tr>
          <td style="text-align: center"><strong>Vue2</strong></td>
          <td style="text-align: center"><strong>Vue3</strong></td>
        </tr>
        <tr>
          <td>beforeCreate()</td>
          <td>
            <span style="color: rgba(255, 0, 0, 1)">use</span>
            <span style="color: rgba(51, 153, 102, 1)">setup()</span>
          </td>
        </tr>
        <tr>
          <td>created()</td>
          <td>
            <span style="color: rgba(255, 0, 0, 1)">use</span>
            <span style="color: rgba(51, 153, 102, 1)">setup()</span>
          </td>
        </tr>
        <tr>
          <td>beforeMount()</td>
          <td>onBeforeMount 挂载DOM前</td>
        </tr>
        <tr>
          <td>mounted()</td>
          <td>onMounted 挂载DOM后</td>
        </tr>
        <tr>
          <td>beforeUpdate()</td>
          <td>onBeforeUpdate 更新组件前</td>
        </tr>
        <tr>
          <td>updated()</td>
          <td>onUpdated  更新组件后</td>
        </tr>
        <tr>
          <td>beforeDestory()</td>
          <td>onBeforeUnmount 更新组件前</td>
        </tr>
        <tr>
          <td>destoryed()</td>
          <td>onUnmounted  卸载销毁后</td>
        </tr>
        <tr>
          <td>activated()</td>
          <td>onActivated</td>
        </tr>
        <tr>
          <td>deactivated()</td>
          <td>onDeactivated</td>
        </tr>
        <tr>
          <td>errorCaptured()</td>
          <td>onErrorCaptured</td>
        </tr>
        <tr>
          <td>&nbsp;</td>
          <td>onRenderTracked(新增) — DebuggerEvent 调试用</td>
        </tr>
        <tr>
          <td>&nbsp;</td>
          <td>onRenderTriggered(新增)&nbsp;— DebuggerEvent 调试用</td>
        </tr>
      </tbody>
    </table>
    <div>
      为什么不用this.$emit的方法来向外触发子组件事件，因为在3.0当中已经不在使用this关键词。
    </div>
    {{name.name}}
    <div v-once>{{name.name}}</div>
    <div v-html="name.name"></div>
    <HelloWorld
      :name="name"
      @childClick="parentClick"
      msg="Welcome to Your Vue.js App"
    />
  </div>
</template>

<script>
import { reactive } from "vue";
import HelloWorld from "@/components/HelloWorld.vue";

export default {
  name: "Home",
  components: {
    HelloWorld,
  },
  setup() {
    const name = reactive({
      name: "hello 番茄",
    });
    const parentClick = (e) => {
      console.log(e);
      console.log("123");
      name.name="<b>改变或的值</b>"+e+"zzzzzzzzzz"
    };
    return { name, parentClick };
  },
};
</script>
