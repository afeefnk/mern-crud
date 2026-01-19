import "./updateuser.css";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/config";
import toast from "react-hot-toast";
import { useEffect } from "react";

const UpdateUser = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  useEffect(() => {
    try {
      const fetchUserData = async () => {
        const response = await axios.get(`${BASE_URL}/user/${id}`);
        if (response.status === 200) {
          const userData = response.data;
          setFormData({
            name: userData.name,
            email: userData.email,
            address: userData.address,
          });
        }
      };
      fetchUserData();
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  }, [id]);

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
      const response = await axios.put(`${BASE_URL}/update-user/${id}`, formData);
      if (response.status === 200) {
        toast.success("User updated successfully!");
        navigate("/");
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

      <h3>Update User</h3>
      <form className="addUserForm" onSubmit={handleSubmit}>
        <InputField
          label="Name"
          type="text"
          name="name"
          value={formData.name}
          placeholder="Enter your name"
          onChange={handleChange}
          required
        />

        <InputField
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          placeholder="Enter your email"
          onChange={handleChange}
          required
        />

        <InputField
          label="Address"
          type="text"
          name="address"
          value={formData.address}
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

export default UpdateUser;
