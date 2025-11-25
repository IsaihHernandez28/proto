<template>
  <div class="page">
    <div class="container">

      <TutoriasForm />

      <div class="layout">

        <div class="col-left">
          <Calendar @select="setFecha" />
        </div>

        <div class="col-right">
          <h3>Horas</h3>

          <div v-if="!horas.length" class="empty">No hay horas asignadas.</div>

          <div v-else class="hours-grid">
            <button 
              v-for="hr in horas" 
              :key="hr"
              class="hour-btn"
              :class="{ selected: selectedHour === hr }"
              @click="selectHour(hr)"
            >
              {{ hr }}
            </button>
          </div>
        </div>  
      </div>

      <div class="botones">
        <TagButton label="Cancelar" />
        <TagButton label="Aceptar" @click="abrirModal" />
      </div>

      <!-- MODAL DE ÉXITO -->
      <ModalExito :show="mostrarModal" @close="cerrarModal" />

    </div>
  </div>
</template>



<script>
import TagButton from "@/components/tagButton.vue";
import Calendar from "@/components/calendar.vue";
import TutoriasForm from "@/components/molecules/tutoriasForm.vue";
import ModalExito from "@/components/organisms/modalExito.vue";

export default {
  name: "HorariosView",
  components: { TagButton, Calendar, TutoriasForm, ModalExito },

  data() {
    return {
      fechaSeleccionada: null,
      horas: ["7:30 AM", "10:35 AM", "3:05 PM", "4:30 PM"],
      selectedHour: null,
      mostrarModal: false
    };
  },

  methods: {
    setFecha(f) {
      this.fechaSeleccionada = f;
    },
    selectHour(hr) {
      this.selectedHour = hr;
    },

    abrirModal() {
      // Aquí podrías validar si seleccionó hora y fecha
      this.mostrarModal = true;
    },

    cerrarModal() {
      this.mostrarModal = false;
      this.$router.push("/tutorias");
    }
  }
};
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

/* --- Botón arriba a la derecha --- */
.top-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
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

/* Texto si no hay horas */
.empty {
  color: #777;
  margin-top: 15px;
}

/* Botones de hora */
.hours-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hour-btn {
  padding: 10px 18px;
  border: 1px solid #0d3b66;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  transition: 0.2s ease;
}

.hour-btn:hover {
  background: #e7f2fb;
}

.hour-btn.selected {
  background: #0d3b66;
  color: white;
  border-color: #0d3b66;
}
</style>
