<template>
<div class="container">
  <header>
    <slot name="header">header 默认</slot>
  </header>
  <main>
    <slot>main 默认</slot>
  </main>
  <footer>
    <slot name="footer">footer 默认</slot>
  </footer>
</div>
</template>

<script>
export default {
  name: "layout",

};
</script>