<template src="./Student.html"></template>

<script lang="ts">
import { defineComponent, ref, onMounted, onBeforeMount, reactive, watch, toRaw } from 'vue'
import { createConfirmDialog } from 'vuejs-confirm-dialog'
import { _ } from 'lodash'
import { Loader } from '@googlemaps/js-api-loader'
import { usePlacesAutocomplete } from 'v-use-places-autocomplete'
import { notify } from '@kyvg/vue3-notification'
import snotify from 'vue3-snotify'
import { useConfirm } from 'v3confirm'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { GoogleMap, Marker } from 'vue3-google-map'
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'

export default defineComponent({
  // props: ['passedEmergencyEncId'],
  setup() {
    return {}
  },
})
</script>
