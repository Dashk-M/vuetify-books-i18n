<<template>
  <v-app>
    <v-app-bar color="primary">
      <v-app-bar-title>📚 {{ $t('app.title') }}</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn variant="text" @click="toggleLang">{{ currentLang }}</v-btn>
      <v-btn variant="text" to="/">{{ $t('app.home') }}</v-btn>
      <v-btn variant="text" to="/favorites">{{ $t('app.favorites') }}</v-btn>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <router-view></router-view>
    </v-main>
  </v-app>
</template>

<script>
export default {
  computed: {
    currentLang() {
      return this.$i18n.locale === 'ru' ? 'EN' : 'RU'
    }
  },
  methods: {
    toggleLang() {
      this.$i18n.locale = this.$i18n.locale === 'ru' ? 'en' : 'ru'
    }
  }
}
</script>