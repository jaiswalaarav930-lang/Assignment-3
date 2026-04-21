import React, { useState } from 'react'
import '../App.css'
import report from '../data'

const ReportCard = () => {

  const [reportState, setReportState] = useState(report)

  //  Add Student
  function submitHandler(event) {
    event.preventDefault()

    const name = event.target.name.value.trim()           
    const marks = Number(event.target.marks.value.trim())

    if (!name || marks === "") return

    const newStudent = { name, marks }

    setReportState((preData) => [...preData, newStudent])

    event.target.reset()
  }

  //  Update Marks
  function handleMarksChange(index, value) {
    const updated = [...reportState]
    updated[index].marks = Number(value)
    setReportState(updated)
  }

  //  Summary
  const total = reportState.length
  const passed = reportState.filter(s => s.marks >= 40).length
  const failed = total - passed

  const average = 100/total

  return (
    <div>
      <h1>ReportCard</h1>

      {/* FORM */}
      <form onSubmit={submitHandler}>
        <input name="name" placeholder="Enter Name" />
        <input name="marks" type="number" placeholder="Enter Marks" />
        <button>Add</button>
      </form>

      {/* SUMMARY */}
      <h2>Total Students: {total}</h2>
      <h2>Passed: {passed}</h2>
      <h2>Failed: {failed}</h2>
      <h2>Average Marks: {average}</h2>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Marks</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {reportState.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>

              <td>
                <input
                type="number"
                  value={item.marks}
                  onChange={(e) =>
                    handleMarksChange(index, e.target.value)
                  }
                
                />
              </td>

              <td
                style={{
                  color: item.marks >= 40 ? "green" : "red",
                  fontWeight: "bold"
                }}
              >
                {item.marks >= 40 ? "Pass" : "Fail"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}

export default ReportCard