import { useEffect, useState } from "react";
import { seedPatients } from "../data/seedPatients";

const STORAGE_KEY = "labtrack-patients-v1";

export function usePatients() {
  const [patients, setPatients] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : seedPatients;
    } catch {
      return seedPatients;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  }, [patients]);

  function savePatient(patient) {
    setPatients(current => {
      const exists = current.some(item => item.id === patient.id);
      return exists
        ? current.map(item => item.id === patient.id ? patient : item)
        : [patient, ...current];
    });
  }

  function deletePatient(id) {
    setPatients(current => current.filter(patient => patient.id !== id));
  }

  return { patients, savePatient, deletePatient };
}