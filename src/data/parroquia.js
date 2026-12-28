export const direccion = 'Plaza de Armas de San Jerónimo, Andahuaylas, Apurímac'

export const contactos = [
  { nombre: 'Despacho parroquial', telefono: '+51 900 600 107', whatsapp: '51900600107' },
]

// Only an explicitly configured public page belongs in the parish footer.
const facebookId = import.meta.env.VITE_PARISH_FACEBOOK_PAGE_ID
export const redes = /^\d+$/.test(facebookId)
  ? [{ nombre: 'Facebook', url: `https://www.facebook.com/profile.php?id=${facebookId}` }]
  : []

export const donaciones = {
  titular: 'Parroquia de San Jerónimo',
  banco: 'Banco de Crédito del Perú (BCP)',
  cuenta: '205-21503875-0-71',
}
