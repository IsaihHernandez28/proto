<template>
  <div class="login-wrapper">

    <!-- ====== CONTENIDO DE LOGIN ====== -->
    <div class="login-content">

      <!-- Tarjeta del formulario -->
      <div class="login-card">
        <div class="card-header"></div>

        <div class="card-body">
          <h3>Usuario</h3>

          <input v-model="matricula" placeholder="A+Clave única / RPE ..." />

          <h3>Contraseña</h3>

          <input v-model="password" type="password" placeholder="Contraseña..." />

          <button @click="login">Entrar</button>
        </div>
      </div>

      <!-- Imagen a la derecha -->
      <img src="@/assets/img1.svg" class="side-image" alt="Agenda de Citas" />
    </div>

  </div>
</template>

<script>
export default {
  name: "LoginView",
  data() {
    return {
      matricula: "",
      password: ""
    }
  },
  methods: {
    login() {
      this.$router.push("/tutorias");
    }
  }
}
</script>

<style scoped>
.login-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #f2f2f2;
}

/* Barra superior */
.header-bar {
  width: 100%;
  background: #08365d;
  padding: 20px;
  display: flex;
  justify-content: center;
}

.header-logo {
  height: 70px;
}

/* Layout general */
.login-content {
  margin-top: 60px;
  display: flex;
  justify-content: center;
  gap: 60px;
  align-items: flex-start;
}

/* Tarjeta del login */
.login-card {
  width: 350px;
  border: 1px solid #d9d9d9;
  background: white;
}

.card-header {
  background: #08365d;
  height: 45px;
}

.card-body {
  padding: 25px;
}

h3 {
  margin-bottom: 10px;
  font-size: 18px;
}

/* Inputs */
input {
  width: 100%;
  margin-top: 12px;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

/* Botón */
button {
  margin-top: 18px;
  padding: 10px;
  width: 100%;
  background: #08365d;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

/* Imagen derecha */
.side-image {
  width: 350px;
  height: auto;
}
</style>
