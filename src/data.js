export const gurudwara = { name: 'Gurudwara Shri Sahibwara', area: 'Phase 5, Mohali, Punjab' }
export const romania = { name: 'The Grand Romania', area: 'Landran–Banur Road, near IT Chowk, Mohali' }
export const events = [
  ['Reception of Baraat', '9:30', 'am', gurudwara],
  ['Anand Karaj', '10:00', 'am', gurudwara],
  ['Lunch', '2:00', 'pm', romania],
  ['Doli', '4:00', 'pm', romania]
]
export const venues = [['The wedding ceremony', gurudwara], ['Lunch and Doli', romania]]
export const maps = v => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${v.name}, ${v.area}`)
export const PHONE = '919417003816'
const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`
export const yes = wa('Sat Sri Akal! We will be happy to join Taranpreet & Harjasjot’s wedding on 24 January 2027.\nName: \nNumber of guests: ')
export const no = wa('Sat Sri Akal! We are sorry we cannot attend Taranpreet & Harjasjot’s wedding on 24 January 2027. Our warmest blessings.\nName: ')
