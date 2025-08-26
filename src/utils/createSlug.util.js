export function createSlug(title) {
  return title
    .normalize('NFD')                  
    .replace(/[\u0300-\u036f]/g, '')  
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')     
    .trim()
    .replace(/\s+/g, '-');            
}