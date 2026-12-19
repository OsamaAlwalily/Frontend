export const authHeader = (): any => {
  return { 'Content-Type': 'application/json;charset=UTF-8' }
}

export const authHeaderMultipart = (): any => {
  return { 'Content-Type': 'multipart/form-data' }
}
