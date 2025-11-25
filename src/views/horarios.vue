<template>
  <div class="page">
    <div class="container">

      <h2 class="titulo">Horarios</h2>

      <div class="botones">
        <TagButton label="Agregar horas" :icon="AddIcon" @click="goToInputs" />
        <TagButton label="Editar horas" :icon="EditIcon" />
        <TagButton label="Eliminar horas" :icon="DeleteIcon" />
      </div>

      <div class="layout">
        <div class="col-left">
          <Calendar @select="setFecha" />
        </div>

        <div class="col-right">
          <h3>Horas asignadas</h3>

          <div v-if="!horas.length" class="empty">No hay horas asignadas.</div>

          <ul v-else>
            <li v-for="hr in horas" :key="hr">{{ hr }}</li>
          </ul>
        </div>

      </div>

    </div>
  </div>
</template>

<script>
import TagButton from "@/components/tagButton.vue";
import Calendar from "@/components/calendar.vue";

import AddIcon from "@/assets/add.svg";
import EditIcon from "@/assets/edit.svg";
import DeleteIcon from "@/assets/delete.svg";

export default {
  name: "HorariosView",
  components: { TagButton, Calendar },
  data() {
    return {
      fechaSeleccionada: null,
      horas: [],
      AddIcon,
      EditIcon,
      DeleteIcon
    }
  },
  methods: {
    setFecha(f) {
      this.fechaSeleccionada = f;
    },
    goToInputs() {
      this.$router.push("/seleccionar")
    }
  }
}
</script>

<style scoped>
.page {
  padding: 25px;
  display: flex;
  justify-content: center;
}

.container {
  width: 1100px;
}

.titulo {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #0d3b66;
}

.botones {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.layout {
  display: flex;
  gap: 25px;
}

.col-left {
  flex: 3;
}

.col-right {
  flex: 1.5;
  background: #fafafa;
  padding: 18px;
  border-radius: 10px;
  border: 1px solid #ddd;
}

.empty {
  color: #777;
  margin-top: 15px;
}

ul {
  padding: 0;
  list-style: none;
}

li {
  background: #e9f2fb;
  padding: 10px;
  border-radius: 6px;
  margin-bottom: 10px;
}
</style>
