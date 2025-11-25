<template>
  <div v-if="show" class="overlay">
    <div class="modal">

      <p class="mensaje">La reservación se completó exitosamente</p>

      <div class="actions">
        <TagButton label="Aceptar" @click="aceptar" />
      </div>

    </div>
  </div>
</template>

<script>
import TagButton from "@/components/tagButton.vue";

export default {
  name: "ModalExito",
  components: { TagButton },
  props: {
    show: Boolean
  },
  methods: {
    aceptar() {
      this.$emit("close");
    }
  }
};
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.25);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal {
  background: white;
  width: 330px;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0px 4px 12px rgba(0,0,0,0.25);
  text-align: center;
}

.mensaje {
  font-size: 17px;
  font-weight: bold;
  color: #003a66;
  margin-bottom: 20px;
}

.actions {
  display: flex;
  justify-content: center;
}
</style>
