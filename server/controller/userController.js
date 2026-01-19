import User from "../model/userModel.js";

export const createUser = async (req, res) => {
  try {
    const { name, email, address } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res
        .status(400)
        .json({ message: "User with this email already exists." });
    }
    const newUser = new User({ name, email, address });
    await newUser.save();
    res
      .status(201)
      .json(newUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const pageNumber = parseInt(req.query.page) || 1; // Current page number
    const limitPerPage = 5; //Number of users per page
    const skipUsers = (pageNumber - 1) * limitPerPage; // Number of users to skip

    const usersData = await User.find().skip(skipUsers).limit(limitPerPage);
    const totalUsers = await User.countDocuments();
    const totalPages = Math.ceil (totalUsers / limitPerPage);


    if (!usersData) {
      return res.status(404).json({ message: "No users found." });
    }
    res.status(200).json({ users: usersData, totalPages, totalUsers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    res
      .status(200)
      .json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found." });
    }
    res
      .status(200)
      .json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found." });
    }
    res.status(200).json({ message: "User deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
