import React, { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import { toast } from "react-toastify";
import { userUpdate } from "../api/userAPI";

const Profile = () => {
  const { userInfo, loading, getUserInfo } = useUser();

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

  useEffect(() => {
    if (!userInfo) {
      getUserInfo();
    } else {
      setUser({
        firstName: userInfo.firstName || "",
        lastName: userInfo.lastName || "",
        email: userInfo.email || "",
        phone: userInfo.phoneNo || "",
      });
    }
  }, [userInfo, getUserInfo]);

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await userUpdate({
        email: user.email,
        phone: user.phone,
        password: passwords.oldPassword,
        newPassword: passwords.newPassword,
      });

      toast.success("Password updated successfully!", { autoClose: 1500 });
      setPasswords({ oldPassword: "", newPassword: "" });
      getUserInfo();
    } catch (error) {
      console.error("Update error:", error.response?.data || error.message);
      toast.error(
        error.response?.data?.message || "Failed to update password",
        { autoClose: 1500 }
      );
    }
  };

  if (loading) {
    return <div className="text-center my-5">Loading profile...</div>;
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow rounded">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3 text-center border-bottom pb-2">
                Account Details
              </h4>

              <form onSubmit={handleSubmit} autoComplete="off">
                {/* Dummy hidden fields to prevent autofill */}
                <input type="text" name="fakeusernameremembered" style={{ display: "none" }} />
                <input type="password" name="fakepasswordremembered" style={{ display: "none" }} />

                <div className="form-row">
                  <div className="form-group col-md-6 mb-3">
                    <label>First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="firstName"
                      value={user.firstName}
                      readOnly
                    />
                  </div>

                  <div className="form-group col-md-6 mb-3">
                    <label>Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="lastName"
                      value={user.lastName}
                      readOnly
                    />
                  </div>
                </div>

                <div className="form-group mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={user.email}
                    readOnly
                  />
                </div>

                <div className="form-group mb-4">
                  <label>Mobile Number</label>
                  <input
                    type="text"
                    className="form-control"
                    name="phone"
                    value={user.phone}
                    readOnly
                  />
                </div>

                <div className="border-top pt-3 mt-4">
                  <h5 className="mb-3">Change Password</h5>

                  <div className="form-group mb-3">
                    <label>Old Password</label>
                    <input
                      type="password"
                      className="form-control"
                      name="oldPassword"
                      value={passwords.oldPassword}
                      onChange={handlePasswordChange}
                      autoComplete="new-password"
                      required
                    />
                  </div>

                  <div className="form-group mb-4">
                    <label>New Password</label>
                    <input
                      type="password"
                      className="form-control"
                      name="newPassword"
                      value={passwords.newPassword}
                      onChange={handlePasswordChange}
                      autoComplete="new-password"
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-dark btn-block">
                  Update Password
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
