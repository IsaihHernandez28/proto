<template>
  <div class="calendar">
    <div class="header">
      <button @click="prevMonth">◀</button>
      <span>{{ monthName }} {{ year }}</span>
      <button @click="nextMonth">▶</button>
    </div>

    <div class="weekdays">
      <div v-for="d in days" :key="d">{{ d }}</div>
    </div>

    <div class="grid">
      <div v-for="day in blanks" :key="'b'+day" class="blank"></div>
      <div
        v-for="day in monthDays"
        :key="day"
        class="day"
        :class="{ selected: selectedDay === day }"
        @click="select(day)"
      >
        {{ day }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CalendarComponent",
  emits: ["select"],
  data() {
    return {
      date: new Date(),
      selectedDay: null,
      days: ["L", "M", "M", "J", "V", "S", "D"]
    }
  },
  computed: {
    year() { return this.date.getFullYear() },
    month() { return this.date.getMonth() },
    monthName() {
      return this.date.toLocaleString("es-MX", { month: "long" }).toUpperCase()
    },
    firstDay() {
      let d = new Date(this.year, this.month, 1)
      let n = d.getDay()
      return n === 0 ? 7 : n
    },
    monthDays() {
      return new Date(this.year, this.month + 1, 0).getDate()
    },
    blanks() {
      return this.firstDay - 1
    }
  },
  methods: {
    nextMonth() {
      this.date = new Date(this.year, this.month + 1)
    },
    prevMonth() {
      this.date = new Date(this.year, this.month - 1)
    },
    select(day) {
      this.selectedDay = day
      this.$emit("select", {
        day,
        month: this.month + 1,
        year: this.year
      })
    }
  }
}
</script>

<style scoped>
.calendar {
  width: 100%;
  border-radius: 8px;
  padding: 15px;
  background: white;
  border: 1px solid #e1e1e1;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0d3b66;
  padding: 10px;
  border-radius: 6px;
  color: white;
  margin-bottom: 15px;
}

.header button {
  background: white;
  color: #0d3b66;
  border: none;
  padding: 4px 8px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}

.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-size: 14px;
  margin-bottom: 6px;
  color: #0d3b66;
  font-weight: 600;
}

.grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}

.day {
  padding: 10px;
  text-align: center;
  border-radius: 6px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: 0.2s;
}

.day:hover {
  background: #e8f1fa;
}

.selected {
  background: #0d3b66 !important;
  color: white !important;
}

.blank {
  height: 32px;
}
</style>
