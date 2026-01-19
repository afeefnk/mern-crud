import "./adduser.css";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/config";
import toast from "react-hot-toast";

const AddUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${BASE_URL}/create-user`, formData);
      if (response.status === 201) {
        toast.success("User added successfully!");
        navigate("/");
        setFormData({
          name: "",
          email: "",
          address: "",
        });
      }
    } catch (error) {
      toast.error("Failed to add user");
      console.error("Error adding user:", error);
    }
  };

  return (
    <div className="addUser">
      <Link to="/" type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i> Back
      </Link>

      <h3>Add New User</h3>
      <form className="addUserForm" onSubmit={handleSubmit}>
        <InputField
          label="Name"
          type="text"
          name="name"
          placeholder="Enter your name"
          onChange={handleChange}
          required
        />

        <InputField
          label="Email"
          type="email"
          name="email"
          placeholder="Enter your email"
          onChange={handleChange}
          required
        />

        <InputField
          label="Address"
          type="text"
          name="address"
          placeholder="Enter your address"
          onChange={handleChange}
          required
        />
        <div className="inputGroup">
          <Button
            text="Submit"
            type="submit"
            className="btn btn-primary submitBtn"
          />
        </div>
      </form>
    </div>
  );
};

export default AddUser;
