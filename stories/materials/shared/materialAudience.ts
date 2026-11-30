/** Student is a presentation capability boundary; authorization stays in the host portal. */
export const isStudentMaterialView = () =>
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('audience') === 'student'
