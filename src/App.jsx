import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Samples from "./pages/Samples";
import Tests from "./pages/Tests";
import Results from "./pages/Results";
import { usePatients } from "./hooks/usePatients";

export default function App(){
  const {patients,savePatient,deletePatient}=usePatients();
  return <AppLayout><Routes>
    <Route path="/" element={<Dashboard patientCount={patients.length}/>}/>
    <Route path="/patients" element={<Patients patients={patients} savePatient={savePatient} deletePatient={deletePatient}/>}/>
    <Route path="/samples" element={<Samples/>}/>
    <Route path="/tests" element={<Tests/>}/>
    <Route path="/results" element={<Results/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></AppLayout>;
}