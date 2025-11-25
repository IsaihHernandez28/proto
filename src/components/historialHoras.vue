<template>
  <div class="historial">
    <h3>Historial de horas</h3>

    <div v-if="horas.length === 0" class="empty">
      No hay horas reservadas
    </div>

    <ul v-else>
      <li v-for="(h, i) in horas" :key="i">
        <strong>{{ h.fecha }}</strong> — {{ h.hora }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "HistorialHoras",
  props: {
    horas: {
      type: Array,
      default: () => []
    }
  }
}
</script>

<style scoped>
.historial {
  width: 100%;
  background: white;
  border: 1px solid #dedede;
  border-radius: 8px;
  padding: 16px;
}

.historial h3 {
  margin-bottom: 10px;
  font-size: 16px;
  color: #0d3b66;
  font-weight: 700;
}

.empty {
  color: #777;
  font-size: 14px;
}

ul {
  padding: 0;
  margin: 0;
  list-style: none;
}

li {
  margin-bottom: 6px;
  font-size: 14px;
}
</style>
