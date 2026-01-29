<template>
  <div>
    <div>练习页面</div>
    <p>原始基础数据：{{ title }}</p>
    <p>原始引用数据：{{ content.text }}</p>
    <p @click="checkVal">点击是否页面刷新</p>
  </div>
</template>

<script>
import { toRefs } from "vue";

export default {
  name: "practice",
  props: {
    title: {
      type: String,
      default: "",
    },
    content: {
      type: Object,
      default() {
        return {
          text: "嗒嗒嗒",
        };
      },
    },
  },
  // context 是一个普通的 JavaScript 对象，也就是说，它不是响应式的，这意味着你可以安全地对 context 使用 ES6 解构。
  //  setup(props, { attrs, slots, emit, expose }) {
  setup(props,context) {
    //  // Attribute (非响应式对象，等同于 $attrs)
    // console.log(context.attrs)

    // // 插槽 (非响应式对象，等同于 $slots)
    // console.log(context.slots)

    // // 触发事件 (方法，等同于 $emit)
    // console.log(context.emit)

    // // 暴露公共 property (函数)
    // console.log(context.expose)


    console.log(props)
    const { title, content } = toRefs(props);
    function checkVal() {
      context.emit("fatherMethod")
      console.log(title.value)
       console.log(content.value.text )
    }
    return { checkVal };
  },
};
</script>