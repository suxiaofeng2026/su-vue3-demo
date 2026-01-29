 <template>
  <div class="memberListContainer">
    <div>
      <span>
        <el-icon>
          <Fold />
        </el-icon>
      </span>
      <div>
        <img src="/images/face/1.jpg" alt="">
        <div @click="changeTheme()">
          <h1>10000</h1>
          <h2>还能怎么办呢，就这样吧</h2>
        </div>
      </div>
    </div>
    <span>
      <el-input v-model="input4" placeholder="搜索">
        <template #prefix>
          <el-icon class="el-input__icon">
            <search />
          </el-icon>
        </template>
      </el-input>
    </span>
    <ul>
      <li v-for="(item, index) in memberList" :key="'list' + index">
        <div>
          <img :src="item.img" alt="">
          <div>
            <h1>{{ item.name }}</h1>
            <h2>{{ item.descript }}</h2>
          </div>
        </div>

      </li>
    </ul>
  </div>
</template>

<script>

export default {
  name: "memberListContainer",
  data() {
    return {
      input4: "",
      memberList: [
        { img: '/images/face/1.jpg', name: "张强", descript: "hi,新的一天！" },
        { img: '/images/face/2.jpg', name: "查尔斯", descript: "匆匆过客" },
        { img: '/images/face/3.jpg', name: "伊丽莎白", descript: "忘不了的昨天。。。" },
      ]
    }
  },
  methods: {
    changeTheme(){
      document.body.style.setProperty('--themeColor', '#ff0000');
    },
    changeMessageB() {

    }
  }
}
</script>