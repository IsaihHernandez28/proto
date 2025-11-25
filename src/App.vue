<template>
  <div id="app">
    <HeaderBar :loginMode="$route.meta.loginHeader" />
    <router-view />
  </div>
</template>

<script>
import HeaderBar from "@/components/header.vue";

export default {
  name: 'App',
  components: { HeaderBar }
}
</script>


<style>
html {
  font-family: Roboto, sans-serif;
}
</style>  