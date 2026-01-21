import React from 'react'
import { useState , useEffect } from 'react'
import {get} from './api'
import { del } from './api'
import { update } from './api'
import "./Dashboard.css"

function Dashboard({goToForm}){
    const [students,setStudents] = useState([]);
    useEffect(()=>{
        fetchStudents();
    },[])
    const fetchStudents = async() => {
        try{
            const res = await get();
            setStudents(res.data);
        }
        catch(error){
            console.log(error);
        }
    };

    const handleDelete = async(id) => {
        if(!window.confirm("Delete this Student?")) return;
        await del(id);
        fetchStudents();
    }

    return (
        <div className="dashboard-container">
            <h2>Student List</h2>
            {/* <button onClick={goToForm}>Add Student</button> */}
            {students.length===0 ? (
                <p>No records found</p>
            ):<table>
                <thead>
                    <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Class</th>
                    <th>Interests</th>
                    <th>Aptitude Score</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                    {students.map((s) => (
                        <tr key={s.id}>
                            <td>{s.id}</td>
                            <td>{s.name}</td>
                            <td>{s.class_name}</td>
                            <td>{s.interests}</td>
                            <td>{s.aptitude_score}</td>
                            <td>
                                <div className="action-buttons">
                                    <button onClick={()=>goToForm(s)} className='update-btn'>Update</button>
                                    <button onClick={()=>handleDelete(s.id)} className='delete-btn'>Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>}
            <div className="add-student-btn-wrapper">
                <button onClick={()=>goToForm(null)} className='add-student-btn'>Add Student</button>
            </div>
        </div>
    )
}
export default Dashboard