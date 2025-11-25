<template>
  <header class="site-header">
    <!-- Top Bar -->
    <div class="top-bar">
      <div class="left">
        <img src="@/assets/logos.svg" class="logo" alt="UASLP Facultad" />
      </div>

      <!-- Botones solo si NO estamos en login -->
      <div class="right" v-if="!loginMode">
        <button class="icon-btn">
          <img src="@/assets/icon-user.svg" alt="Perfil" />
        </button>
        <button class="icon-btn">
          <img src="@/assets/icon-chat.svg" alt="Chat" />
        </button>
      </div>
    </div>

    <!-- Tabs solo si NO estamos en login -->
    <div class="tabs-container" v-if="!loginMode">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="tab-btn"
        :class="{ active: activeTab === tab }"
        @click="activeTab = tab"
      >
        {{ tab }}
        <span class="underline" :class="{ active: activeTab === tab }"></span>
      </button>
    </div>
  </header>
</template>


<script>
export default {
  name: "HeaderBar",

  props: {
    loginMode: Boolean
  },

  data() {
    return {
      activeTab: "Tutorias",
      tabs: ["Tutorias", "Historial", "Recomendaciones"],
    };
  },
};
</script>

<style scoped>
/* Variables como clases porque scoped bloquea :root */
:global(html) {
  --nav-dark: #07365c;
  --tab-line: #ffffff;
}

.site-header {
  width: 100%;
  background: var(--nav-dark);
}

/* TOP BAR */
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
}

.logo {
  height: 55px;
}

/* ICONOS */
.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  margin-left: 10px;
}

.icon-btn img {
  width: 28px;
  height: 28px;
  filter: brightness(0) invert(1);
}

/* BOTTOM BAR */
.tabs-container {
  display: flex;
  justify-content: center;
  gap: 120px;
  padding-top: 10px;
  background: var(--nav-dark);
}

.tab-btn {
  position: relative;
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  font-weight: 600;
  padding: 12px 0;
  cursor: pointer;
}

/* Línea del Figma bajo el texto */
.underline {
  display: block;
  width: 0;
  height: 3px;
  background: var(--tab-line);
  margin: 6px auto 0;
  transition: width 0.3s;
}

/* Línea activa funcionando */
.underline.active {
  width: 80px;
}
</style>
