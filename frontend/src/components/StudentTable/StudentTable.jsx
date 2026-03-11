import { FaEdit, FaTrash } from "react-icons/fa";
import "./StudentTable.css";

const StudentTable = ({
  students,
  editStudent,
  deleteStudent,
  currentPage,
  studentsPerPage,
}) => {
  if (students.length === 0) {
    return <p className="empty">No students found</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="students-table">
        <thead>
          <tr>
            <th>SL No.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th className="actions-header">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => {
            const serialNumber =
              (currentPage - 1) * studentsPerPage + index + 1;

            return (
              <tr key={student.id}>
                <td className="serial">{serialNumber}</td>

                <td className="student-name">{student.name}</td>

                <td className="student-email">{student.email}</td>

                <td className="student-age">{student.age}</td>

                <td className="actions">
                  <button
                    className="icon-btn edit-btn"
                    onClick={() => editStudent(student)}
                    title="Edit Student"
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="icon-btn delete-btn"
                    onClick={() => deleteStudent(student.id)}
                    title="Delete Student"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;