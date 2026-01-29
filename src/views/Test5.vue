<template>
  <div class="tinymce">
    <el-form :inline="true" :model="formInline" size="small">
      <el-form-item label="文件地址">
        <el-input v-model="formInline.url" placeholder="文件地址"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getInfo">获取</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="saveInfo">保存</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getSelection">获取选中内容</el-button>
      </el-form-item>
    </el-form>

    <textarea :id="tinymceId" v-model="tinymceHtml"></textarea>
    <span v-html="tinymceHtml"></span>
  </div>
</template>

<style  >
.tinymce {
  width: 1000px;
  margin: 0 auto;
  padding: 15px;
}
</style>
<script>
import tinymce from "tinymce";

export default {
  name: "tinymce",
  data() {
    return {
      tinymceId: "tinymce",
      formInline: { url: "/api/html/getById?id=1" },
      id: "",
      tinymceHtml: "请输入<b>内容</b> <i>斜体</i>",
      // init: {
      //   selector: "#tinymce", // 容器，可使用css选择器
      //   language_url: "tinymce/langs/zh_CN.js",
      //   language: "zh_CN",

      //   skin_url: "tinymce/skins/ui/oxide", // 主题样式
      //   content_css: "tinymce/skins/content/default/content.css",
      //   height: 550,

      //   menubar: true, // 隐藏最上方menu菜单
      //   // toolbar: true, // false禁用工具栏（隐藏工具栏）
      //   browser_spellcheck: true, // 拼写检查
      //   branding: false, // 去水印
      //   statusbar: false, // 隐藏编辑器底部的状态栏
      //   elementpath: false, // 禁用下角的当前标签路径
      //   paste_data_images: true, // 允许粘贴图像
      //   external_plugins: {
      //     "kityformula-editor":
      //       "/tinymce/plugins/kityformula-editor/plugin.min.js",
      //   },
      //   theme: "silver", // 主题
      //   plugins: "code kityformula-editor anchor wordcount",
      //   toolbar: "code kityformula-editor anchor wordcount",
      // },
    };
  },
  created() {
    this.tinymceId = this.guid();
  },
  mounted() {
    this.tinymceinit();
    setTimeout(() => {
      this.setTinymceHtml();
    }, 5000);
  },
  methods: {
    guid() {
      function S4() {
        return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
      }
      return (
        S4() +
        S4() +
        "-" +
        S4() +
        "-" +
        S4() +
        "-" +
        S4() +
        "-" +
        S4() +
        S4() +
        S4()
      );
    },
    getSelection() {
      let that = this;
      console.log(tinymce.get(that.tinymceId).selection.getContent());
    },
    setTinymceHtml() {
      let that = this;
      tinymce.get(that.tinymceId).setContent("我是重置的数据");
    },
    tinymceinit() {
      // console.log("ddddddddddddddddddd")
      const that = this;
      const setting = {
        selector: "#" + that.tinymceId, // 容器，可使用css选择器
        language_url: "tinymce/langs/zh_CN.js",
        language: "zh_CN",

        skin_url: "tinymce/skins/ui/oxide", // 主题样式
        content_css: "tinymce/skins/content/default/content.css",
        height: 550,

        menubar: true, // 隐藏最上方menu菜单
        // toolbar: true, // false禁用工具栏（隐藏工具栏）
        browser_spellcheck: true, // 拼写检查
        branding: false, // 去水印
        statusbar: false, // 隐藏编辑器底部的状态栏
        elementpath: false, // 禁用下角的当前标签路径
        paste_data_images: true, // 允许粘贴图像
        external_plugins: {
          "kityformula-editor":
            "/tinymce/plugins/kityformula-editor/plugin.min.js",
        },
        theme: "silver", // 主题
        plugins: "code kityformula-editor anchor wordcount",
        toolbar: "code kityformula-editor anchor wordcount",
        init_instance_callback: (editor) => {
          editor.on("NodeChange change keyUp setContent", () => {
            that.tinymceHtml = editor.getContent();
          });
        },
      };
      //  Object.assign(setting, _this.setting);
      tinymce.init(setting);
    },
    getInfo() {
      fetch(this.formInline.url).then((res) => {
        console.log(res);
        this.id = res.data.id;
        this.tinymceHtml = res.data.hcontent;
      });
    },
    saveInfo() {
      if (this.id) {
        fetch
          .post("/api/html/update", { hcontent: this.tinymceHtml, id: this.id })
          .then((res) => {
            let result = res.data;
            if (result === "success") {
              this.$message.success("update ok");
            }
          });
      } else {
        this.$http
          .post("/api/html/save", { hcontent: this.tinymceHtml })
          .then((res) => {
            console.log(res);
            let result = res.data;
            if (result === "sucess") {
              this.$message.success("save ok");
            }
          });
      }
    },
  },
};
</script>
