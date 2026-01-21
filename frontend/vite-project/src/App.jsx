import { useState } from "react";
import Dashboard from "./Dashboard";
import StudentForm from "./StudentForm";

function App() {
  const [current, setCurrent] = useState("dashboard");
  const [student , setStudent] = useState(null);

  return (
    <>
      {current === "dashboard" && (
        <Dashboard goToForm={(student) => {
          setStudent(student);
          setCurrent("form")
        }} />
      )}

      {current === "form" && (
        <StudentForm studentData = {student} goToDashboard={()=>{
          setStudent(null);
          setCurrent("dashboard")
        }} />
      )}
    </>
  );
}

export default App;
