import { defineStore } from "pinia";

// Simulando banco de dados
const MOCK_SPECIALTIES = [
  { id: 1, name: "Cardiologia" },
  { id: 2, name: "Ortopedia" },
  { id: 3, name: "Dermatologia" },
];

const MOCK_DOCTORS = [
  { id: 101, name: "Dr. House", specialtyId: 1 },
  { id: 102, name: "Dr. Strange", specialtyId: 1 },
  { id: 103, name: "Dr. Bones", specialtyId: 2 },
  { id: 104, name: "Dr. Pimple Popper", specialtyId: 3 },
];

const MOCK_SLOTS = [
  { id: 1001, time: "09:00", doctorId: 101 },
  { id: 1002, time: "10:30", doctorId: 101 },
  { id: 1003, time: "14:00", doctorId: 102 },
  { id: 1004, time: "08:00", doctorId: 103 },
];

export const useClinicStore = defineStore("clinic", {
  actions: {
    async getPatientHistory(patientId: number) {
      // Simula API
      await new Promise((r) => setTimeout(r, 500));
      // Retorna histórico baseado no patientId
      if (patientId === 1) {
        return [
          {
            id: 1,
            date: "2023-01-15",
            doctor: "Dr. House",
            diagnosis: "Lupus?",
          },
          {
            id: 2,
            date: "2023-05-20",
            doctor: "Dr. Strange",
            diagnosis: "Dor mágica",
          },
        ];
      } else {
        return [
          {
            id: 3,
            date: "2023-03-10",
            doctor: "Dr. Bones",
            diagnosis: "Fratura exposta",
          },
        ];
      }
    },

    async getSpecialties() {
      await new Promise((r) => setTimeout(r, 300));
      return MOCK_SPECIALTIES;
    },

    async getDoctorsBySpecialty(specialtyId: number) {
      await new Promise((r) => setTimeout(r, 300));
      return MOCK_DOCTORS.filter((d) => d.specialtyId === specialtyId);
    },

    async getSlotsByDoctor(doctorId: number) {
      await new Promise((r) => setTimeout(r, 300));
      return MOCK_SLOTS.filter((s) => s.doctorId === doctorId);
    },
  },
});
