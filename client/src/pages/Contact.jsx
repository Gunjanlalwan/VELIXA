import React, { useState } from "react";
import axios from "axios";
import AddImage from "../assets/img/banner.png";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useUser } from "../context/UserContext";
import { BASE_URL } from "../config";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const contactData = {
      name,
      email,
      phoneNo,
      message,
    };
    try {
      const response = await axios.post(
        `${BASE_URL}/contact`,
        contactData
      );
      if (response.status === 200 || response.status === 201) {
        toast.success(response?.data?.message || "Message sent successfully!");
        setName("");
        setEmail("");
        setPhoneNo("");
        setMessage("");
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong. Please try again later.");
      }
    }
  };
  const { company } = useUser();

  return (
    <>
      <section className="page-add">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="page-breadcrumb">
                <h2>
                  Contact us<span>.</span>
                </h2>
              </div>
            </div>
            <div className="col-lg-8">
              <img src={AddImage} alt="Contact Banner" />
            </div>
          </div>
        </div>
      </section>

      <div className="contact-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="row">
                  <div className="col-lg-12">
                    <input
                      type="text"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      required
                    />
          
                  </div>
                  <div className="col-lg-12">
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E-mail"
                      required
                    />
                    

                    <input
                      type="text"
                      name="phoneNo"
                      value={phoneNo}
                      onChange={(e) => setPhoneNo(e.target.value)}
                      placeholder="Phone Number"
                      required
                    />

                    <textarea
                      name="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Message"
                      required
                    ></textarea>
                  </div>
                  <div className="col-lg-12 text-right">
                    <button type="submit" className="btn btn-outline-dark">
                      Send message
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="col-lg-3 offset-lg-1">
              <div className="contact-widget">
                <div className="cw-item">
                  <h5>Location</h5>
                  <ul>
                    {company ? (
                      <>
                        <li>
                          <strong>{company.company_Name}</strong>
                        </li>
                        <li>{company.address}</li>
                      </>
                    ) : (
                      <li>Loading...</li>
                    )}
                  </ul>
                </div>
                <div className="cw-item">
                  <h5>Phone</h5>
                  <ul>
                    {company ? (
                      <li>{company.contact_phone}</li>
                    ) : (
                      <li>Loading...</li>
                    )}
                  </ul>
                </div>
                <div className="cw-item">
                  <h5>E-mail</h5>
                  <ul>
                    {company ? (
                      <>
                        <li>{company.contact_email}</li>
                        <li>{company.website}</li>
                      </>
                    ) : (
                      <li>Loading...</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
