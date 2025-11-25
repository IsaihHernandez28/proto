<template>
  <div class="form-container">
    <BaseSelect
      placeholder="Ciencias de la computación"
      :options="areas"
      v-model="selectedArea"
    />

    <BaseSelect
      placeholder="Selecciona materia"
      :options="materiasFiltradas"
      v-model="selectedMateria"
    />

    <BaseSelect
      placeholder="Selecciona un profesor"
      :options="profesoresFiltrados"
      v-model="selectedProfesor"
    />
  </div>
</template>

<script>
import BaseSelect from "../atoms/baseSelect.vue";

export default {
  components: { BaseSelect },
  data() {
    return {
      selectedArea: "",
      selectedMateria: "",
      selectedProfesor: "",

      areas: [
        { label: "Ciencias de la computación", value: "cc" },
      ],

      materias: [
        { label: "Estructura de Datos II", value: "ed2", area: "cc" },
      ],

      profesores: [
        { label: "Miguel Ángel de la Cruz", value: "p1", materia: "ed2" },
        { label: "Eloy Hernández Castro", value: "p2", materia: "ed2" },
        { label: "Silvia Luz Vaca Rivera", value: "p3", materia: "ed2" },
        { label: "Ignacio Nuñez Varela", value: "p4", materia: "ed2" },
      ],
    };
  },
  computed: {
    materiasFiltradas() {
      return this.materias.filter((m) => m.area === this.selectedArea);
    },
    profesoresFiltrados() {
      return this.profesores.filter(
        (p) => p.materia === this.selectedMateria
      );
    },
  },
};
</script>

<style scoped>
.form-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
}
</style>
