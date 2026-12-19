/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */
// Composables
import { createVuetify } from 'vuetify'

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { ar, en, de, fr, es, ru } from 'vuetify/locale'
import * as components from 'vuetify/components'
import * as labsComponents from 'vuetify/labs/components'
import snotify from 'vue3-snotify'
import 'vue3-snotify/style'

import * as directives from 'vuetify/directives'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
const vuetify = createVuetify({
  components: {
    ...components,
    ...labsComponents,
    directives,
    snotify,
  },
})
export default vuetify
