import { useState } from "react";
import axios from "axios";

function StudentForm({ onStudentAdded }) {
  const [formData, setFormData] = useState({
    student_id: "",
    name: "",
    roll_no: "",
    class_name: "",
    phone: "",
    address: "",
  
    photo:null
  });
  const handleFileChange = (e) => {
  setFormData({
    ...formData,
    photo: e.target.files[0]
  });
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.preventDefault();

  const data = new FormData();
  data.append("student_id", formData.student_id);
  data.append("name", formData.name);
  data.append("roll_no", formData.roll_no);
  data.append("class_name", formData.class_name);
  data.append("phone", formData.phone);
  data.append("address", formData.address);

  if (formData.photo) {
    data.append("photo", formData.photo);
  }
    axios.post("http://127.0.0.1:8000/api/students/", formData, {
  headers: {
    "Content-Type": "multipart/form-data"
  }
})
      .then(res => {
        onStudentAdded(res.data);
        setFormData({
          student_id: "",
          name: "",
          roll_no: "",
          class_name: "",
          phone: "",
          address: "",
        
        });
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Add Student</h2>

      <form onSubmit={handleSubmit} className="space-y-2">

        <input name="student_id" placeholder="Student ID"
          value={formData.student_id} onChange={handleChange}
          className="border p-2 w-full" />
        <input type="file" onChange={handleFileChange} />
        <input name="name" placeholder="Name"
          value={formData.name} onChange={handleChange}
          className="border p-2 w-full" />

        <input name="roll_no" placeholder="Roll No"
          value={formData.roll_no} onChange={handleChange}
          className="border p-2 w-full" />

        <input name="class_name" placeholder="Class"
          value={formData.class_name} onChange={handleChange}
          className="border p-2 w-full" />

        <input name="phone" placeholder="Phone"
          value={formData.phone} onChange={handleChange}
          className="border p-2 w-full" />

        <input name="address" placeholder="Address"
          value={formData.address} onChange={handleChange}
          className="border p-2 w-full" />
          
        <button className="bg-blue-500 text-white px-4 py-2">
          Add Student
        </button>

      </form>
    </div>
  );
}

export default StudentForm;