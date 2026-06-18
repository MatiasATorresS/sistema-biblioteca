export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const today = () => new Date().toISOString();
export const fmtDate = (iso) => iso ? new Intl.DateTimeFormat('es-CL').format(new Date(iso)) : '—';
export const normalize = (value) => String(value ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function matchesSearch(item, query, fields) { const q = normalize(query); return fields.some((f) => normalize(item[f]).includes(q)); }
export function exportCsv(name, rows) { const csv = rows.map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(',')).join('\n'); const blob = new Blob([csv], { type: 'text/csv' }); const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `${name}.csv` }); a.click(); URL.revokeObjectURL(a.href); }
