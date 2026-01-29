<template>
  <div class="hello">
    <h1>{{ msg }}</h1>
    <button @click="handleClick">组件</button>

    <div>{{ userName }}</div>
    <button @click="updateFormData">按钮</button>
  </div>
</template>

<script>
import { reactive, toRefs, watch } from "vue";
export default {
  name: "HelloWorld",
  props: {
    msg: String,
  },
  setup(props, { emit }) {
    const formData = reactive({
      userName: "admin",
      password: "123456",
    });
    const data = toRefs(formData);

    const updateFormData = () => {
      formData.userName = "superAadmin";
    };

    watch(formData, (newVal, oldVal) => {
      console.log(newVal + ":===" + oldVal);
    });

    const handleClick = () => {
      emit("childClick", "hello");
    };
    return {
      ...data,
      updateFormData,
      props,
      handleClick,
    };
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
h3 {
  margin: 40px 0 0;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
</style>
