<template>
  <button 
    class="tag-button"
    :class="{ active: isActive }"
    @click="$emit('click')"
  >
    <span class="label">{{ label }}</span>

    <span class="icon" v-if="icon">
      <img :src="icon" alt="icon" />
    </span>
  </button>
</template>

<script>
export default {
  name: "TagButton",
  props: {
    label: String,
    icon: String,
    isActive: Boolean
  },
  emits: ["click"]
}
</script>

<style scoped>
.tag-button {
  padding: 8px 16px;
  background: #0D3B66;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: 0.2s ease;
}

.tag-button:hover {
  background: #0b3458;
}

.tag-button.active {
  background: #12497f;
}

.icon img {
  width: 16px;
  height: 16px;
}
</style>
