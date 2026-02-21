import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import axios from "axios";
import toast from "react-hot-toast";

const EditStudent = () => {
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

  const onsubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(
        `http://localhost:8080/api/students/${id}`,
        student,
      );

      if (data.success) {
        toast.success(data.message);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error);
    }
  };

  useEffect(() => {
    fetchStudent(id);
  }, [id]);
  return (
    <div className="w-full h-screen bg-light flex items-center justify-center">
      <div className="w-120 h-100 bg-white shadow-lg rounded border-2 border-gray-400 p-10">
        {student && (
          <form onSubmit={onsubmitHandler}>
            <h1 className="text-2xl text-center font-semibold pb-2">
              Edit Student
            </h1>
            <div className="flex flex-col gap-2 py-2">
              <label htmlFor="name" className="font-medium">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={student.name}
                onChange={(e) =>
                  setStudent({ ...student, name: e.target.value })
                }
                placeholder="Enter name"
                className="py-1 px-1.5 border border-gray-400 "
                autoComplete="off"
              />
            </div>
            <div className="flex flex-col gap-2 py-2">
              <label htmlFor="email" className="font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={student.email}
                onChange={(e) =>
                  setStudent({ ...student, email: e.target.value })
                }
                placeholder="Enter email"
                className="py-1 px-1.5 border border-gray-400 "
                autoComplete="off"
              />
            </div>
            <div className="flex flex-col gap-2 py-2">
              <label htmlFor="course" className="font-medium">
                Course
              </label>
              <input
                type="text"
                id="course"
                value={student.course}
                onChange={(e) =>
                  setStudent({ ...student, course: e.target.value })
                }
                placeholder="Enter course"
                className="py-1 px-1.5 border border-gray-400 "
                autoComplete="off"
              />
            </div>
            <button className="py-1 px-1.5 border border-gray-400 mx-auto flex w-auto my-5 cursor-pointer">
              Update Student
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditStudent;
