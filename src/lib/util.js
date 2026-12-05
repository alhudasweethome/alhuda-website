export const ytId = (u = '') => {
  const m = u.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : '';
};
export const digits = (n = '') => n.replace(/\D/g, '');
