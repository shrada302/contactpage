import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  // 1. Initial State
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    messageType: "Suggestion",
    message: "",
    mobile: ""
  });

  // 2. Handle Input Changes
  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  // 3. Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:3001/visitors", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json" 
      },
      body: JSON.stringify(formData)
    })
    .then((res) => res.json())
    .then((data) => {
      console.log("Response from server:", data);
      alert("Sent successfully to Database and Email!");

      // --- RESET FORM DATA TO INITIAL STATE ---
      setFormData({
        fullname: "",
        email: "",
        messageType: "Suggestion",
        message: "",
        mobile: ""
      });
    })
    .catch((err) => {
      console.error("Error connecting to backend:", err);
      alert("Failed to send. Is the backend server running?");
    });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="mb-4 text-center">Contact Us</h2>
        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* Full Name */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Full Name <span className="text-danger">*</span></label>
              <input 
                className="form-control" 
                type="text" 
                name="fullname" 
                value={formData.fullname} 
                onChange={handleChange} 
                required 
                placeholder="John Doe"
              />
            </div>

            {/* Mobile */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Mobile <span className="text-danger">*</span></label>
              <input 
                className="form-control" 
                type="text" 
                name="mobile" 
                value={formData.mobile} 
                onChange={handleChange} 
                required 
                placeholder="98XXXXXXXX"
              />
            </div>

            {/* Email */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Email Address</label>
              <input 
                className="form-control" 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="example@gmail.com"
              />
            </div>

            {/* Message Type */}
            <div className="col-md-6 mb-3">
              <label className="form-label">What are you looking for? <span className="text-danger">*</span></label>
              <select 
                className="form-control" 
                name="messageType" 
                value={formData.messageType} 
                onChange={handleChange}
                required
              >
                <option value="Suggestion">Suggestion</option>
                <option value="Complaint">Complaint</option>
                <option value="Inquiry">Inquiry</option>
              </select>
            </div>

            {/* Message */}
            <div className="col-md-12 mb-3">
              <label className="form-label">Message <span className="text-danger">*</span></label>
              <textarea 
                className="form-control" 
                name="message" 
                rows="4" 
                value={formData.message} 
                onChange={handleChange} 
                required 
                placeholder="Write your message here..."
              ></textarea>
            </div>
          </div>

          <div className="text-center mt-3">
            <button type="submit" className="btn btn-success btn-lg px-5">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;