<template src="./SearchStudents.html"></template>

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
import StudentService from '../services/StudentService'
import Student from '../dto/Student'
import DataTableOptions from '../dto/common/DataTableOptions'

export default defineComponent({
  // props: ['passedEmergencyEncId'],
  setup() {
    const std = ref<Student>(new Student())
    let allStudents = ref<Student[]>([])
    const dataTableOptions = ref(new DataTableOptions())
    const headers = [
      {
        title: 'م',
        value: 'studentId',
        key: 'studentId',
        align: 'center',
        sortable: false,
        width: '6%',
      },
      {
        title: 'الاسم الأول',
        value: 'firstName',
        key: 'firstName',
        sortable: false,
        width: '15%',
      },
      {
        title: 'الاسم الأخير',
        value: 'lastName',
        key: 'lastName',
        sortable: false,
        width: '15%',
      },
      {
        title: 'رقم الهاتف',
        value: 'mobileNum',
        key: 'mobileNum',
        sortable: false,
        width: '10%',
      },
      {
        title: 'النوع',
        value: 'custGender',
        key: 'custGender',
        sortable: false,
        width: '10%',
      },
      {
        title: 'تاريخ الميلاد',
        value: 'birthDate',
        key: 'birthDate',
        sortable: false,
        width: '10%',
      },
      {
        title: '',
        value: 'view',
        key: 'view',
        sortable: false,
        width: '1%',
      },
      {
        title: '',
        value: 'update',
        key: 'update',
        sortable: false,
        width: '1%',
      },
      {
        title: '',
        value: 'delete',
        key: 'delete',
        sortable: false,
        width: '1%',
      },
    ]

    const search = () => {
      StudentService.search(dataTableOptions.value, std.value).then((response) => {
        allStudents.value = response.data.itemsList
        dataTableOptions.value.totalElements = response.data.totalElements
        dataTableOptions.value.totalPages = response.data.totalPages
        dataTableOptions.value.page = response.data.page
        dataTableOptions.value.itemsPerPage = response.data.itemsPerPage
      })
    }
    return { search, headers, allStudents, dataTableOptions, std }
  },
})
</script>
