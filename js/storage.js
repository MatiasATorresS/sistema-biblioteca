const KEY = 'bibliotecaNova.v1';
const seed = {
  books: [
    { id: 'L-001', title: 'Cien años de soledad', author: 'Gabriel García Márquez', category: 'Novela', isbn: '9780307474728', year: 1967, status: 'Disponible' },
    { id: 'L-002', title: 'El principito', author: 'Antoine de Saint-Exupéry', category: 'Infantil', isbn: '9780156012195', year: 1943, status: 'Prestado' },
    { id: 'L-003', title: 'Clean Code', author: 'Robert C. Martin', category: 'Tecnología', isbn: '9780132350884', year: 2008, status: 'Disponible' }
  ],
  users: [
    { id: 'U-001', name: 'María Torres', document: '12.345.678-9', email: 'maria@correo.cl', phone: '+56 9 1111 2222' },
    { id: 'U-002', name: 'Diego Fuentes', document: '98.765.432-1', email: 'diego@correo.cl', phone: '+56 9 3333 4444' }
  ],
  loans: [
    { id: 'P-001', userId: 'U-001', bookId: 'L-002', loanDate: new Date().toISOString(), returnDate: '', status: 'Activo' }
  ]
};
export const getData = () => JSON.parse(localStorage.getItem(KEY)) || structuredClone(seed);
export const saveData = (data) => localStorage.setItem(KEY, JSON.stringify(data));
export function updateData(mutator) { const data = getData(); mutator(data); saveData(data); return data; }
export const nextId = (prefix, list) => `${prefix}-${String(list.length + 1).padStart(3, '0')}`;
