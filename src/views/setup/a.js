
import { reactive, ref, onMounted, computed, watch } from "vue";
export default {
  setup() {
    let title = ref("滴滴");
    const resetTitle = () => {
      title.value = "已经修改了title Value！";
    };
    const name = reactive({
      name: "hello 番茄",
    });

    let book = reactive({
      name: "js编程",
      price: 50,
    });
    // ref函数仅能监听基本类型的变化，不能监听复杂类型的变化（比如对象、数组）
    // 监听复杂类型的变化可以使用reactive函数
    const count = ref(100);
    const increamt = () => {
      count.value++;
    };
    // 2.通过ref属性获取元素
    const resetname = () => {
      book.name = "c#";
    };

    watch(
      () => book.name,
      () => {
        //通过一个函数返回要监听的属性
        console.log("书名改变了");
      }
    );
    //computed
    const computeCount = computed(() => count.value * 10); //使用computed记得需要引入，这也是刚接触3.0容易忘记的事情

    const box = ref(null);
    onMounted(() => {
      console.log("123");
      console.log(box);
    });

    // 监听count

    watch(count, (newVal, oldVal) => {
      console.log("newVal:", newVal);
      console.log("oldVal:", oldVal);
    });



    return {
      title,
      name,
      count,
      increamt,
      computeCount,
      resetname,
      resetTitle,
    };
  },
};

