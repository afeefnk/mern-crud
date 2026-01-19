import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/config";
import axios from "axios";
import "./user.css";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import toast from "react-hot-toast";

const User = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/users?page=${page}`);
        setUsers(response.data.users);
        setTotalPages(response.data.totalPages);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, [page]);

  const deleteUser = async (userId) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this user?",
    );
    if (!isConfirmed) return;

    try {
      const response = await axios.delete(`${BASE_URL}/delete-user/${userId}`);
      if (response.status === 200) {
        setUsers(users.filter((user) => user._id !== userId));
        toast.success("User deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="userTable">
      <Link to="/add-user" type="button" class="btn btn-primary">
        Add User <i class="fa-solid fa-user-plus"></i>
      </Link>
      {users.length === 0 ? (
        <p className="not-found">No users found.</p>
      ) : (
        <>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th scope="col">SlNo.</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Address</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => {
                return (
                  <tr>
                    <td>{(page - 1) * 5 + (index + 1)}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.address}</td>
                    <td className="actionButtons">
                      <Link
                        to={`/update-user/${user._id}`}
                        type="button"
                        class="btn btn-info"
                      >
                        <i class="fa-solid fa-pen-to-square"></i>
                      </Link>

                      <button
                        type="button"
                        class="btn btn-danger"
                        onClick={() => {
                          deleteUser(user._id);
                        }}
                      >
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="pagination">
            <Button
              text="Previous"
              type="button"
              className="btn btn-primary"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            />
            <span>
              Showing {page} of {totalPages}
            </span>
            <Button
              text="Next"
              type="button"
              className="btn btn-primary"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default User;
