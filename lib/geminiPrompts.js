const formatJob = (job = {}) => `Perusahaan: ${job.company || '-'}\nPosisi: ${job.position || '-'}\nLokasi: ${job.location || '-'}\nPlatform: ${job.platform || '-'}\nLink: ${job.link || '-'}\nCatatan: ${job.notes || '-'}`;
const formatProfile = (p = {}) => `Nama: ${p.name || '-'}\nPendidikan: ${p.education || '-'}\nLokasi: ${p.location || '-'}\nMinat: ${p.interests || '-'}\nPengalaman: ${p.experience || '-'}\nTarget role: ${p.targetRoles || '-'}`;

export const buildPrompt = (type, job, profile) => {
  const base = `Gunakan Bahasa Indonesia natural untuk fresh graduate SMK, jujur, tidak melebih-lebihkan, jangan panggil HR pakai nama perusahaan.\n\nProfil kandidat:\n${formatProfile(profile)}\n\nData lowongan:\n${formatJob(job)}\n\n`;
  const tasks = {
    chat_hr: 'Buat pesan WA singkat mulai dengan "Halo Kak" atau "Halo, selamat pagi/siang". Tanyakan lowongan masih tersedia, sebut posisi, sumber bila ada, siap mengikuti proses seleksi.',
    follow_up: 'Buat pesan follow-up lamaran yang sopan, tidak memaksa, singkat.',
    job_analysis: 'Format: 1) Cocok/tidak 2) Alasan 3) Risiko 4) Sorotan CV 5) Saran chat HR 6) Skor 1-10.',
    interview_prep: 'Format: 1) Perkenalan 30 detik 2) 8 pertanyaan interview 3) Contoh jawaban singkat 4) Hal yang jangan diucapkan 5) Pertanyaan balik untuk HR.',
    cv_bullet: 'Buat ringkasan profil, 6 bullet CV ATS-friendly, dan 5 skill relevan. Jujur tanpa pengalaman palsu.',
    intro: 'Buat perkenalan diri interview 30 detik, jelas dan natural.'
  };
  return `${base}${tasks[type] || tasks.intro}`;
};

export const offlineTemplate = (type, job, profile) => {
  const name = profile?.name || 'Saya';
  if (type === 'chat_hr') return `Halo Kak, izin bertanya apakah lowongan ${job?.position || 'posisi ini'} di ${job?.company || 'perusahaan kakak'} masih tersedia? Saya ${name}, fresh graduate ${profile?.education || 'SMK'} dan siap mengikuti proses seleksi. Terima kasih.`;
  if (type === 'follow_up') return `Halo Kak, izin follow-up terkait lamaran saya untuk posisi ${job?.position || '-'} di ${job?.company || '-'}. Jika berkenan, saya siap untuk tahapan berikutnya. Terima kasih atas waktunya.`;
  return `Halo, perkenalkan saya ${name}, lulusan ${profile?.education || 'SMK'} dari ${profile?.location || '-'} dengan minat di ${profile?.interests || '-'}. Saya memiliki pengalaman ${profile?.experience || '-'} dan siap berkontribusi di posisi ${job?.position || 'yang dilamar'}.`;
};
