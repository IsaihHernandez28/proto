<template>
  <div class="select-container" @click="toggle">
    <div class="selected-option">
      <span>{{ selectedLabel }}</span>
      <svg class="arrow" viewBox="0 0 24 24">
        <path d="M7 10l5 5 5-5" stroke="#003A66" stroke-width="2" fill="none" />
      </svg>
    </div>

    <ul v-if="open" class="dropdown">
      <li
        v-for="option in options"
        :key="option.value"
        @click.stop="select(option)"
      >
        {{ option.label }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "BaseSelect",
  props: {
    options: { type: Array, required: true },
    modelValue: { type: [String, Number], default: "" },
    placeholder: { type: String, default: "Selecciona una opción" }
  },
  data() {
    return {
      open: false,
    };
  },
  computed: {
    selectedLabel() {
      const item = this.options.find((o) => o.value === this.modelValue);
      return item ? item.label : this.placeholder;
    },
  },
  methods: {
    toggle() {
      this.open = !this.open;
    },
    select(option) {
      this.$emit("update:modelValue", option.value);
      this.open = false;
    },
  },
};
</script>

<style scoped>
.select-container {
  width: 100%;
  border: 1px solid #003a66;
  border-radius: 6px;
  padding: 10px;
  position: relative;
  cursor: pointer;
  background: white;
}
.selected-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
  color: #003a66;
}
.arrow {
  width: 18px;
  height: 18px;
}
.dropdown {
  position: absolute;
  top: 48px;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #003a66;
  border-radius: 6px;
  list-style: none;
  padding: 0;
  margin: 0;
  z-index: 20;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
}
.dropdown li {
  padding: 10px;
  transition: background 0.2s;
}
.dropdown li:hover {
  background: #e5eef7;
}
</style>
