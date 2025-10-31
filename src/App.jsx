import React, { useState } from "react";
import { Formik } from "formik";
import "./App.css";

export default function App() {
  
  const REGEX = {
    title: /^[a-zA-Z\s]{3,50}$/,
    to: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
    message: /^.{10,300}$/,
  };

  
  const [form, setForm] = useState({
    title: "",
    to: "",
    message: "",
    file: null,
  });

  
  const [errors, setErrors] = useState({});

  
  function handleValidate(values = form) {
    const newErrors = {};

    if (!values.to) newErrors.to = "Required";
    else if (!REGEX.to.test(values.to)) newErrors.name = "Invalid email address";

    if (!values.title) newErrors.title = "Required";
    else if (!REGEX.title.test(values.title)) newErrors.title = "Can only contain letters and spaces (3-50 characters)";

  
    if (!values.message) newErrors.message = "Required";
    else if (!REGEX.message.test(values.message))
      newErrors.message = "Message must be 10-300 characters";

    return newErrors;
  }

  
   function handleChange(e) {
    const { name, value, files, type } = e.target;
    const newForm = {
      ...form,
      [name]: type === "file" ? files[0] : value, //  xử lý input file riêng
    };
    setForm(newForm);
    setErrors(handleValidate(newForm)); //  validate ngay khi nhập
  }

 
  function handleSubmit() {
    const newErrors = handleValidate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert("Vui lòng sửa các lỗi trước khi gửi!");
    } else {
      alert(`Form submitted successfully!\nFile: ${form.file?.name || "No file"}`);
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
      <h1>Contact Form</h1>

      <Formik
        initialValues={form}
        validate={handleValidate}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            

            {/* Email */}
            <div className={`custom-input ${errors.to ? "custom-input-error" : ""}`}>
              <label>To</label>
              <input
                type="email"
                name="to"
                value={form.to}
                onChange={handleChange}
              />
              {errors.to && <p className="error">{errors.to}</p>}
            </div>

            {/* title */}
            <div className={`custom-input ${errors.name ? "custom-input-error" : ""}`}>
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={form.name}
                onChange={handleChange}
              />
              {errors.title && <p className="error">{errors.title}</p>}
            </div>


            {/* Message */}
            <div className={`custom-input ${errors.message ? "custom-input-error" : ""}`}>
              <label>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
              />
              {errors.message && <p className="error">{errors.message}</p>}
            </div>

            {/*  File input */}
            <div className="custom-input">
              <label>Attachment (optional)</label>
              <input
                type="file"
                name="file"
                onChange={handleChange}
                accept="image/*,.pdf,.docx" //
              />
              {form.file && (
                <p className="file-name">📎 {form.file.name}</p>
              )}
            </div>

            <button type="submit">Submit</button>
          </form>
        )}
      </Formik>
    </div>
  );
}