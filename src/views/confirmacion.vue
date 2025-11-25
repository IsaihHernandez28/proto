<template>
  <div class="page">
    <div class="box">
      <h2>¡Tutoría reservada!</h2>
      <p>Has reservado tu tutoría exitosamente.</p>

      <button @click="$router.push('/horarios')">Volver</button>
    </div>
  </div>
</template>

<script>
export default { name: "ConfirmacionView" }
</script>

<style scoped>
.page {
  display: flex;
  justify-content: center;
  padding-top: 50px;
}

.box {
  width: 400px;
  text-align: center;
}

button {
  margin-top: 20px;
  width: 200px;
  padding: 12px;
  background: #0d3b66;
  color: white;
  border-radius: 8px;
  border: none;
  cursor: pointer;
}
</style>
