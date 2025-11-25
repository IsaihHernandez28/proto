<template>
  <div class="card" @click="$emit('select')">
    <h3>{{ time }}</h3>
    <p>{{ status }}</p>
  </div>
</template>

<script>
export default {
  name: "ScheduleCard",
  props: ["time", "status"]
}
</script>

<style scoped>
.card {
  border: 1px solid #0d3b66;
  padding: 15px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
}
.card:hover {
  background: #0d3b66;
  color: white;
}
h3 {
  margin: 0;
  font-size: 18px;
}
p {
  margin: 0;
  opacity: 0.7;
}
</style>
