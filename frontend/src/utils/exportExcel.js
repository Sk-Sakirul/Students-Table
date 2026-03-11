import * as XLSX from "xlsx";

export const exportStudentsToExcel = (students) => {
  if (!students || students.length === 0) {
    alert("No student data available to export.");
    return;
  }

  // Remove serial column and export only required fields
  const formattedData = students.map((student) => ({
    Name: student.name,
    Email: student.email,
    Age: student.age,
  }));

  // Create worksheet
  const worksheet = XLSX.utils.json_to_sheet(formattedData);

  // Adjust column widths
  worksheet["!cols"] = [
    { wch: 22 }, // Name
    { wch: 32 }, // Email
    { wch: 8 }, // Age
  ];

  // Create workbook
  const workbook = XLSX.utils.book_new();

  // Append sheet
  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  // Download file
  XLSX.writeFile(workbook, "students.xlsx");
};