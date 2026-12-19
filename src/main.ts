import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { registerPlugins } from '@/plugins'
import vuetify from './plugins/vuetify'
import moment from 'moment'
import App from './App.vue'
import router from './router'
import snotify from 'vue3-snotify'
import 'vue3-snotify/style'
import Notifications from '@kyvg/vue3-notification'
import VueConfirmPlugin from 'v3confirm'
import VueNumerals from 'vue-numerals'
import * as ConfirmDialog from 'vuejs-confirm-dialog'
import 'vue-sonner/style.css'
import VueApexCharts from 'vue3-apexcharts'
import '@mdi/font/css/materialdesignicons.css'

const app = createApp(App)
// app.use(Vue3ConfirmDialog);
// app.component('vue3-confirm-dialog', Vue3ConfirmDialog.default)
app.use(VueConfirmPlugin, {
  root: '#confirm',
  yesText: 'Yes',
  noText: 'No',
})
app.use(Notifications)
app.use(ConfirmDialog)
app.use(VueNumerals)
app.use(snotify)
app.use(createPinia())
app.use(router)
app.use(vuetify)
app.use(VueApexCharts)
registerPlugins()
app.mount('#app')
