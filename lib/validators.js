export const validateJob = (values) => {
  const errors = {};
  if (!values.company?.trim()) errors.company = 'Nama perusahaan wajib diisi.';
  if (!values.position?.trim()) errors.position = 'Posisi wajib diisi.';
  if (values.link && !/^https?:\/\//i.test(values.link)) {
    errors.link = 'Link harus dimulai dengan http:// atau https://';
  }
  return errors;
};
