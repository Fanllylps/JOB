export const downloadFile = (filename, content, mimeType = 'text/plain') => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportJobsToCSV = (jobs) => {
  const headers = ['company', 'position', 'location', 'platform', 'status', 'link', 'deadline', 'followUpDate', 'notes'];
  const rows = jobs.map((job) => headers.map((h) => `"${String(job[h] || '').replaceAll('"', '""')}"`).join(','));
  return [headers.join(','), ...rows].join('\n');
};

export const exportAIOutputToTXT = (output) => `Judul: ${output.title}\nTipe: ${output.type}\nTanggal: ${output.createdAt}\n\n${output.result}`;
export const exportAllToJSON = (data) => JSON.stringify(data, null, 2);

export const importJSON = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    try { resolve(JSON.parse(e.target.result)); } catch { reject(new Error('File JSON tidak valid')); }
  };
  reader.onerror = () => reject(new Error('Gagal membaca file'));
  reader.readAsText(file);
});
