<template>
  <div class="select-wrapper">
    <label class="label">{{ label }}</label>
    <select class="select" v-model="model">
      <option disabled value="">Selecciona una opción</option>
      <option v-for="opt in options" :key="opt" :value="opt">
        {{ opt }}
      </option>
    </select>
  </div>
</template>

<script>
export default {
  name: "SelectInput",
  props: ["label", "modelValue", "options"],
  emits: ["update:modelValue"],
  computed: {
    model: {
      get() { return this.modelValue },
      set(v) { this.$emit("update:modelValue", v) }
    }
  }
}
</script>

<style scoped>
.label {
  font-size: 14px;
  margin-bottom: 6px;
  font-weight: 600;
  color: #0d3b66;
}

.select {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #d0d0d0;
  background: white;
  font-size: 14px;
}
.select:focus {
  outline: 2px solid #0d3b66;
}
.select-wrapper {
  margin-bottom: 18px;
}
</style>
