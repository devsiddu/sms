import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const AddStudent = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const { navigate } = useAppContext();

  const onsubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:8080/api/students/add",
        { name: name, email: email, course: course },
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
  return (
    <div className="w-full h-screen bg-light flex items-center justify-center">
      <div className="w-120 h-100 bg-white shadow-lg rounded border-2 border-gray-400 p-10">
        <form onSubmit={onsubmitHandler}>
          <h1 className="text-2xl text-center font-semibold pb-2">
            Add New Student
          </h1>
          <div className="flex flex-col gap-2 py-2">
            <label htmlFor="name" className="font-medium">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Enter course"
              className="py-1 px-1.5 border border-gray-400 "
              autoComplete="off"
            />
          </div>
          <button className="py-1 px-1.5 border border-gray-400 mx-auto flex w-auto my-5 cursor-pointer">
            Add Student
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
