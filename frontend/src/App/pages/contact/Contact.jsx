import React, { useState } from "react";
import "./css/Contact.css";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [msg, setMsg] = useState("");

  // Handle Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit Contact Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await axios.post("http://localhost:1122/app/createcontact", form);

      setMsg("Your message has been sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });

    } catch (error) {
      console.log(error);
      setMsg("Something went wrong!");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="container contact-container py-5">

        <h2 className="text-center fw-bold mb-4">Contact Us</h2>

        <div className="card shadow-sm p-4">

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Subject</label>
              <input
                type="text"
                className="form-control"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                className="form-control"
                rows="4"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button className="btn btn-warning text-white w-100 mt-3">
              Send Message
            </button>

            {msg && <p className="text-center mt-3 text-success">{msg}</p>}
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
