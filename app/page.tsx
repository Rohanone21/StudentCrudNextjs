"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Home() {
  interface Student {
    _id: string;
    FullName: string;
    Email: string;
    Phone: number;
    Gender: string;
    Dob: string;
    Course: string;
    Department: string;
  }

  const [students, setStudents] = useState<Student[]>([]);
  const [FullName, setFullName] = useState<string>("");
  const [Email, setEmail] = useState<string>("");
  const [Phone, setPhone] = useState<number | "">("");
  const [Gender, setGender] = useState<string>("");
  const [Dob, setDob] = useState<string>("");
  const [Course, setCourse] = useState<string>("");
  const [Department, setDepartment] = useState<string>("");

  const GetData = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/students");
      setStudents(res.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const DeleteStudent = async (id: string) => {
    if (confirm("Are you sure you want to delete this student?")) {
      try {
        await axios.delete(`http://localhost:3000/api/students/${id}`);
        alert("Student Deleted Successfully");
        GetData();
      } catch (error) {
        console.log(error);
      }
    }
  };

  const AddStudent = async () => {
    if (!FullName || !Email || !Phone) {
      alert("Please fill out the required fields (Name, Email, Phone)");
      return;
    }
    try {
      await axios.post("http://localhost:3000/api/students", {
        FullName,
        Email,
        Phone: Number(Phone),
        Gender,
        Dob,
        Course,
        Department,
      });
      alert("Student Added Successfully");
      setFullName("");
      setEmail("");
      setPhone("");
      setGender("");
      setDob("");
      setCourse("");
      setDepartment("");
      GetData();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    GetData();
  }, []);

  return (
    <>
      <div className="container">
        <header className="header">
          <h1>Student Management System</h1>
          <p>Manage and track student registrations efficiently</p>
        </header>

        {/* Form Card section */}
        <div className="card form-card">
          <h2 className="card-title">Register New Student</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                placeholder="John Doe"
                name="FullName"
                value={FullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                placeholder="johndoe@example.com"
                name="Email"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="number"
                placeholder="Enter phone number"
                name="Phone"
                value={Phone}
                onChange={(e) => setPhone(e.target.value === "" ? "" : Number(e.target.value))}
              />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select
                name="Gender"
                value={Gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                name="Dob"
                value={Dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Course</label>
              <input
                type="text"
                placeholder="e.g. B.Sc. Computer Science"
                name="Course"
                value={Course}
                onChange={(e) => setCourse(e.target.value)}
              />
            </div>

            <div className="form-group full-width">
              <label>Department</label>
              <select
                name="Department"
                value={Department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
              </select>
            </div>
          </div>
          
          <div className="form-actions">
            <button className="btn btn-primary" onClick={AddStudent}>
              Add Student Record
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="card table-card">
          <h2 className="card-title">Enrolled Students</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Gender</th>
                  <th>Date of Birth</th>
                  <th>Course</th>
                  <th>Department</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.length > 0 ? (
                  students.map((student) => (
                    <tr key={student._id}>
                      <td className="font-medium">{student.FullName}</td>
                      <td>{student.Email}</td>
                      <td>{student.Phone || "—"}</td>
                      <td>
                        <span className={`badge badge-${(student.Gender || "other").toLowerCase()}`}>
                          {student.Gender || "Not Specified"}
                        </span>
                      </td>
                      <td>{student.Dob ? new Date(student.Dob).toLocaleDateString() : "—"}</td>
                      <td>{student.Course || "—"}</td>
                      <td>{student.Department || "—"}</td>
                      <td style={{ textAlign: "center" }}>
                        <button 
                          className="btn btn-danger btn-sm" 
                          onClick={() => DeleteStudent(student._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="noData">
                      <div className="empty-state">
                        <p>No student records found at this time.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }

        .container {
          min-height: 100vh;
          background: #f8fafc;
          padding: 40px 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .header {
          text-align: center;
          margin-bottom: 40px;
        }

        .header h1 {
          color: #0f172a;
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -0.5px;
          margin-bottom: 8px;
        }

        .header p {
          color: #64748b;
          font-size: 16px;
        }

        .card {
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05);
          border: 1px solid #e2e8f0;
          padding: 32px;
          margin-bottom: 32px;
        }

        .card-title {
          font-size: 20px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 24px;
          border-bottom: 2px solid #f1f5f9;
          padding-bottom: 12px;
        }

        /* Form Grid Adjustments */
        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group.full-width {
          grid-column: 1 / -1;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        /* Inputs & Select Elements styled like Tailwind */
        input, select {
          width: 100%;
          padding: 10px 14px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background-color: #fff;
          font-size: 15px;
          color: #334155;
          transition: all 0.2s;
          outline: none;
        }

        input:focus, select:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
        }

        .form-actions {
          margin-top: 24px;
          display: flex;
          justify-content: flex-end;
        }

        /* Styled Buttons */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 15px;
          padding: 10px 20px;
          border-radius: 8px;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary {
          background-color: #2563eb;
          color: white;
        }

        .btn-primary:hover {
          background-color: #1d4ed8;
        }

        .btn-danger {
          background-color: #ef4444;
          color: white;
        }

        .btn-danger:hover {
          background-color: #dc2626;
        }

        .btn-sm {
          padding: 6px 12px;
          font-size: 13px;
          border-radius: 6px;
        }

        /* Table Styling */
        .table-card {
          padding: 24px 0px 0px 0px; /* Adjusting container margins for a flush edge look */
          overflow: hidden;
        }

        .table-card .card-title {
          margin-left: 24px;
          margin-right: 24px;
        }

        .table-container {
          overflow-x: auto;
          width: 100%;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        thead {
          background: #f8fafc;
          border-bottom: 2px solid #e2e8f0;
        }

        th {
          padding: 14px 24px;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #64748b;
        }

        td {
          padding: 16px 24px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 15px;
          color: #334155;
        }

        .font-medium {
          font-weight: 600;
          color: #0f172a;
        }

        tbody tr:hover {
          background: #f1f5f9;
        }

        /* Status Pills (Badges) */
        .badge {
          display: inline-flex;
          padding: 4px 8px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 600;
        }

        .badge-male {
          background-color: #dbeafe;
          color: #1e40af;
        }

        .badge-female {
          background-color: #fce7f3;
          color: #9d174d;
        }

        .badge-other {
          background-color: #f1f5f9;
          color: #475569;
        }

        .noData {
          padding: 48px !important;
          text-align: center;
          color: #64748b;
        }

        @media (max-width: 768px) {
          .container {
            padding: 16px;
          }
          
          .card {
            padding: 20px;
          }

          table {
            min-width: 900px; /* Forces scroll bar if screens get narrow */
          }
        }
      `}</style>
    </>
  );
}