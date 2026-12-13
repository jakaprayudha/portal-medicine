/* Status kepatuhan integrasi nasional. Ubah di sini bila ada pembaruan. */
export const SATUSEHAT = {
  updated: '4 November 2026',
  env: 'Production',
  resources: [
    ['Kunjungan pasien', 'Encounter'],
    ['Kondisi / diagnosis', 'Condition'],
    ['Observasi', 'Observation'],
    ['Tindakan', 'Procedure'],
    ['Resume diet', 'Composition'],
    ['Imunisasi', 'Immunization'],
    ['Resep obat', 'MedicationRequest'],
    ['Tebus obat', 'MedicationDispense'],
    ['Alergi intoleran', 'AllergyIntolerance'],
    ['Radiologi', 'ImagingStudy'],
    ['Permintaan pemeriksaan', 'ServiceRequest'],
    ['Impresi klinis', 'ClinicalImpression'],
    ['Spesimen', 'Specimen'],
    ['Laporan pemeriksaan', 'DiagnosticReport'],
    ['Rencana perawatan', 'CarePlan'],
    ['Catatan pengobatan', 'MedicationStatement'],
    ['Respon kuesioner', 'QuestionnaireResponse'],
    ['Data obat', 'Medication'],
    ['Episode perawatan', 'EpisodeOfCare'],
  ] as [string, string][],
};

export const DEVICES: [string, string, string][] = [
  ['PACS', 'Philips Vue PACS', 'Seluruh modality radiologi, gambar & ekspertise kembali ke RME'],
  ['LIS', 'BYOSIS', 'Order dan hasil laboratorium dua arah tanpa input ulang'],
];

export const BPJS: [string, string][] = [
  ['VClaim', 'Cek peserta, SEP, rujukan, surat kontrol, SPRI'],
  ['Antrean Online', 'Mobile JKN, task ID, kuota dan jadwal dokter'],
  ['Aplicares', 'Ketersediaan tempat tidur real-time'],
  ['PCare', 'Layanan faskes tingkat pertama'],
  ['i-Care JKN', 'Riwayat pelayanan peserta untuk dokter'],
  ['RME BPJS', 'Pengiriman rekam medis elektronik ke BPJS'],
  ['Apotek Online', 'Resep dan klaim obat kronis'],
  ['Fingerprint', 'Verifikasi sidik jari peserta di loket dan anjungan'],
];
