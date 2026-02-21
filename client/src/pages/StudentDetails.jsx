import { User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import axios from "axios";
import toast from "react-hot-toast";

const StudentDetails = () => {
  const { id } = useParams();
  const [student, setStudent] = useState({
    id: "",
    name: "",
    email: "",
    course: "",
  });
  const { navigate } = useAppContext();

  const fetchStudent = async (id) => {
    try {
      const { data } = await axios.get(
        "http://localhost:8080/api/students/" + id,
      );

      if (data.success) {
        setStudent(data.data);
      } else {
        toast.error(data.message);
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
      navigate("/");
    }
  };

  useEffect(() => {
    fetchStudent(id);
  }, [id]);
  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-50">
      {student && (
        <div className="relative w-100 h-60 bg-white shadow-lg rounded-xl flex flex-col items-center pt-16">
          {/* Profile Icon */}
          <div className="w-24 h-24 rounded-full bg-gray-400 flex items-center justify-center absolute -top-12 shadow-md">
            <User size={50} color="#FFF" />
          </div>

          {/* Student Info */}
          <div className="space-y-2 text-center">
            <p>
              <span className="font-semibold">Name:</span> {student.name}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {student.email}
            </p>
            <p>
              <span className="font-semibold">Course:</span> {student.course}
            </p>
          </div>
          <Link
            to={`/student/edit/${student.id}`}
            className="mt-10 px-2 py-1 bg-indigo-500 text-white rounded"
          >
            Edit Student
          </Link>
        </div>
      )}
    </div>
  );
};

export default StudentDetails;
