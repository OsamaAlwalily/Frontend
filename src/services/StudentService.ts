import axios from 'axios'
import { authHeader } from '@/utils/auth-header'
import { authHeaderMultipart } from '@/utils/auth-header'
import { Paths } from '@/Paths'
import DataTableOptions from '@/dto/common/DataTableOptions'
import Student from '@/dto/Student'

export default {
  // addUpdateEmergency: (emergency: FormData) => {
  //   let res = axios.post(Paths.BASE_URL + 'emergency/addUpdateEmergency', emergency, {
  //     headers: authHeaderMultipart(),
  //   })
  //   return res
  // },
  search: (dataTableOptions: DataTableOptions, search: Student) => {
    let res = axios.post(
      Paths.BASE_URL +
        'student/findAllStudents/?page=' +
        (dataTableOptions.page - 1) +
        '&size=' +
        dataTableOptions.itemsPerPage +
        '',
      search,
      {
        headers: authHeader(),
      }
    )
    return res
  },

  // findEmergencyById: (encId: string) => {
  //   let res = axios.post(Paths.BASE_URL + 'emergency/findEmergencyById', null, {
  //     headers: authHeader(),
  //     params: {
  //       encId,
  //     },
  //   })
  //   return res
  // },

  // deleteEmergency: (encId) => {
  //   let res = axios.post(Paths.BASE_URL + 'emergency/deleteEmergency', null, {
  //     headers: authHeader(),
  //     params: {
  //       encId,
  //     },
  //   })
  //   return res
  // },
}
