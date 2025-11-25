<template>
  <div class="schedule-card">

    <div class="left">
      <h2 class="title">{{ title }}</h2>
      <p class="teacher">{{ teacher }}</p>

      <div class="row">
        <span class="label">Hora:</span>
        <span class="value">{{ time }}</span>

        <span class="label ml-6">Fecha:</span>
        <span class="value">{{ date }}</span>
      </div>
    </div>

    <div class="right">
      <TagButton
        label="Cancelar"
        :isActive="false"
        class="cancel-btn"
        @click="$emit('cancel')"
      />
    </div>

  </div>
</template>

<script>
import TagButton from "./tagButton.vue";

export default {
  name: "ScheduleItemCard",
  components: { TagButton },
  props: {
    title: String,
    teacher: String,
    time: String,
    date: String
  }
};
</script>

<style scoped>
.schedule-card {
  width: 100%;
  border: 1px solid #bfbfbf;
  border-radius: 10px;
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
}

/* Columna izquierda */
.left {
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 4px 0;
  color: #000;
}

.teacher {
  font-size: 14px;
  margin: 0;
  color: #000;
  margin-bottom: 6px;
}

.row {
  display: flex;
  align-items: center;
  font-size: 14px;
}

.label {
  font-weight: 700;
}

.value {
  margin-left: 4px;
}

/* Columna derecha */
.right {
  display: flex;
  align-items: center;
}

/* Ajustes al TagButton para que se vea como en tu figma */
.cancel-btn {
  background: white !important;
  color: #0d3b66 !important;
  border: 1px solid #0d3b66 !important;
  padding: 4px 18px !important;
  border-radius: 999px !important;
  font-size: 13px !important;
  min-height: 32px;
}
</style>
