import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";
import { Link } from "react-router-dom";
import { Eye, Pen, Trash } from "lucide-react";
const Home = () => {
  const [students, setStudents] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const { navigate } = useAppContext();

  const fetchStudents = async () => {
    try {
      const { data } = await axios.get("http://localhost:8080/api/students");
      if (data.success) {
        setStudents(data.data);
        console.log(students);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteStudent = async (id) => {
    if (!confirm("Are you sure")) {
      return;
    }
    try {
      const { data } = await axios.delete(
        `http://localhost:8080/api/students/${id}`,
      );
      if (data.success) {
        toast.success(data.message);
        fetchStudents();
      } else {
        toast.error(data.message);
        fetchStudents();
      }
    } catch (error) {
      console.log(error);
      toast.error(error);
    }
  };
  const searchStudent = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:8080/api/students/find?email=${searchValue}`,
      );
      if (data.success) {
        toast.success(data.message);
        setStudents([data.data]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchValue.trim() === "") {
        fetchStudents();
      } else {
        searchStudent();
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  return (
    <>
      <div className="mt-5 ms-8">
        <div className="flex justify-between">
          <button
            onClick={() => navigate("/add")}
            className="px-3 py-2 mt-2 bg-indigo-500 text-white rounded"
          >
            Add Student
          </button>

          <div className="me-10 mt-2 gap-3 flex">
            <input
              type="search"
              id="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="search student by email.."
              className="px-1.5 py-1 border border-gray-200"
            />
          </div>
        </div>
        <h2 className="mt-10 font-semibold text-2xl mb-3">List Students</h2>

        <div className="overflow-x-auto">
          <table className="min-w-7xl border border-gray-300 divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700 border border-gray-300">
                  Name
                </th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700 border border-gray-300">
                  Email
                </th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700 border border-gray-300">
                  Role
                </th>
                <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700 border border-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border border-gray-300">
                    {student.name}
                  </td>
                  <td className="px-4 py-2 border border-gray-300">
                    {student.email}
                  </td>
                  <td className="px-4 py-2 border border-gray-300">
                    {student.course}
                  </td>
                  <td className="px-4 py-2 border border-gray-300 text-center space-x-2">
                    <div className="flex justify-evenly">
                      <div className="relative group">
                        <Link to={`/student/${student.id}`}>
                          <Eye size={20} />
                        </Link>
                        <span
                          className="absolute -top-8 left-1/2 -translate-x-1/2 
                       opacity-0 group-hover:opacity-100 
                       bg-gray-800 text-white text-xs px-2 py-1 rounded 
                       transition whitespace-nowrap"
                        >
                          View
                        </span>
                      </div>
                      <div className="relative group">
                        <Link to={`/student/edit/${student.id}`}>
                          <Pen size={20} />
                        </Link>
                        <span
                          className="absolute -top-8 left-1/2 -translate-x-1/2 
                       opacity-0 group-hover:opacity-100 
                       bg-gray-800 text-white text-xs px-2 py-1 rounded 
                       transition whitespace-nowrap"
                        >
                          Edit
                        </span>
                      </div>
                      <div className="relative group">
                        <button onClick={() => deleteStudent(student.id)}>
                          <Trash size={20} />
                        </button>
                        <span
                          className="absolute -top-8 left-1/2 -translate-x-1/2 
                       opacity-0 group-hover:opacity-100 
                       bg-gray-800 text-white text-xs px-2 py-1 rounded 
                       transition whitespace-nowrap"
                        >
                          Delete
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Home;
