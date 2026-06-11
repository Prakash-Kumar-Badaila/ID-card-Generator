import { useEffect, useState } from "react";
import axios from "axios";
import StudentForm from "./components/StudentForm";
import IDCard from "./components/IDCard";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = () => {
    axios.get("http://127.0.0.1:8000/api/students/")
      .then(res => setStudents(res.data));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleStudentAdded = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <div className="p-5 flex gap-10">

      {/* LEFT SIDE */}
      <div className="w-1/2">
        <StudentForm onStudentAdded={handleStudentAdded} />

        <h2 className="text-xl font-bold mt-5">Students</h2>

        {students.map((stu) => (
          <div
            key={stu.id}
            onClick={() => setSelectedStudent(stu)}
            className="border p-2 mt-2 cursor-pointer hover:bg-gray-100"
          >
            {stu.name} - {stu.student_id}
          </div>
        ))}
      </div>

      {/* RIGHT SIDE - ID CARD */}
      <div className="w-1/2">
        <IDCard student={selectedStudent} />
      </div>

    </div>
  );
}

export default App;