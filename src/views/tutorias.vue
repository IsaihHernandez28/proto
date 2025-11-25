<template>
  <div class="page">
    <div class="container">

      <!-- Botón arriba a la derecha -->
      <div class="header-actions">
        <TagButton
          label="Solicitar Tutoría"
          :isActive="false"
          class="solicitar-btn"
          @click="goToAgendarTutorias"
        />
      </div>

      <h1 class="titulo">Tutorías Agendadas</h1>

      <!-- Card -->
      <ScheduleItemCard
        title="Proyectos Computacionales II"
        teacher="Sandra Edith Nava Muñoz"
        time="12:05 PM"
        date="12/04/2025"
        @cancel="handleCancel"
      />

    </div>
  </div>
</template>

<script>
import TagButton from "@/components/tagButton.vue";
import ScheduleItemCard from "@/components/scheduleItemCard.vue";

import AddIcon from "@/assets/add.svg";
import EditIcon from "@/assets/edit.svg";

export default {
  name: "HorariosView",
  components: {
    TagButton,
    ScheduleItemCard
  },
  data() {
    return {
      AddIcon,
      EditIcon,
    };
  },
  methods: {
    handleCancel() {
      console.log("Se canceló la clase");
    },
    goToAgendarTutorias() {
      this.$router.push("/agendarTutorias");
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

/* === Aquí se alinea el botón arriba a la derecha === */
.header-actions {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}

.solicitar-btn {
  background: white !important;
  color: #0d3b66 !important;
  border: 1px solid #0d3b66 !important;
  padding: 6px 20px !important;
  border-radius: 999px !important;
  font-size: 14px !important;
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
  margin-top: 25px;
}
</style>
