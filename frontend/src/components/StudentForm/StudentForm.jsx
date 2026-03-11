import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import "./StudentForm.css";

const initialFormState = {
  id: "",
  name: "",
  email: "",
  age: "",
};

const StudentForm = ({
  addStudent,
  updateStudent,
  editingStudent,
  closeForm,
}) => {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setForm({
        id: editingStudent.id || "",
        name: editingStudent.name || "",
        email: editingStudent.email || "",
        age: editingStudent.age || "",
      });
    } else {
      setForm(initialFormState);
    }
  }, [editingStudent]);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.age) {
      newErrors.age = "Age is required";
    } else if (form.age < 1 || form.age > 100) {
      newErrors.age = "Age must be between 1 and 100";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (editingStudent) {
      updateStudent(form);
    } else {
      addStudent(form);
    }

    setForm(initialFormState);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setForm(initialFormState);
    setErrors({});
  };

  const handleCancel = () => {
    setForm(initialFormState);
    closeForm();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="form-header">
          <h3>{editingStudent ? "Edit Student" : "Add Student"}</h3>

          <button className="close-btn" onClick={closeForm}>
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="student-form">
          {/* Name */}
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter student name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}

          {/* Email */}
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter student email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          {/* Age */}
          <label className="form-label">Age</label>
          <input
            type="number"
            name="age"
            min="1"
            max="100"
            placeholder="Enter student age"
            value={form.age}
            onChange={handleChange}
          />
          {errors.age && <p className="error">{errors.age}</p>}

          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              {editingStudent ? "Update Student" : "Add Student"}
            </button>

            {editingStudent ? (
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            ) : (
              <button type="button" className="clear-btn" onClick={handleClear}>
                Clear
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;