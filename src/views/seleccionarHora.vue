<template>
  <div class="page">
    <div class="box">

      <h2>Seleccionar horario</h2>

      <SelectInput label="Materia" :options="materias" v-model="materia" />
      <SelectInput label="Profesor" :options="profesores" v-model="profesor" />

      <Calendar @select="setFecha" />

      <h3>Horas</h3>

      <div class="horas-grid">
        <button 
          v-for="h in horasDisponibles" 
          :key="h"
          class="hora-btn"
          @click="selectHora(h)"
        >
          {{ h }}
        </button>
      </div>

      <button class="aceptar" @click="confirmar">Aceptar</button>

    </div>
  </div>
</template>

<script>
import Calendar from "@/components/calendar.vue"
import SelectInput from "@/components/selectInput.vue"

export default {
  name: "SeleccionarHorariosView",
  components: { Calendar, SelectInput },

  data() {
    return {
      materias: ["Programación", "Interfaces", "Estructuras", "Inteligencia Artificial"],
      profesores: ["Juan Pérez", "María López", "Carlos Gómez"],

      materia: null,
      profesor: null,
      fecha: null,
      horaSeleccionada: null,

      horasDisponibles: ["7:00 AM", "9:00 AM", "10:30 AM", "12:00 PM", "3:00 PM", "4:30 PM"]
    }
  },

  methods: {
    setFecha(f) {
      this.fecha = f;
    },
    selectHora(h) {
      this.horaSeleccionada = h;
    },
    confirmar() {
      if (!this.materia || !this.profesor || !this.fecha || !this.horaSeleccionada)
        return alert("Completa todos los campos");

      this.$router.push("/confirmacion")
    }
  }
}
</script>

<style scoped>
.page {
  display: flex;
  justify-content: center;
  padding: 25px;
}

.box {
  width: 900px;
}

.horas-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 20px 0;
}

.hora-btn {
  padding: 10px;
  border: none;
  background: #e3eefb;
  color: #0d3b66;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
}

.aceptar {
  width: 100%;
  padding: 12px;
  background: #0d3b66;
  color: white;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  margin-top: 20px;
}
</style>
