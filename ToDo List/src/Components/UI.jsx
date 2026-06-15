import { useState, useEffect ,useMemo } from "react";
import { AddVal } from "../Context/AddvalueContex";
import { Link, Route, Routes } from "react-router-dom";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import ToDoTaks from "./ToDoTaks";
import EditModal from "./EditModal";
import Snackbar from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";


export default function TODoUI() {
    const [AddValue, setAddValue] = useState([]);
    const [listValue, setListValue] = useState({ title: "", Desc: "", Done: false });
    const [filter , setFilter] = useState("All");

    const Filtered = useMemo(() => {
        return AddValue.filter((f) => {
            if (filter == "Done") return f.Done;
            if (filter == "NotDone") return !f.Done;
            return true;
        });
    }, [AddValue , filter]) 
    useEffect(() => {
        const savedTasks = localStorage.getItem("tasks");
        if (savedTasks) {
            setAddValue(JSON.parse(savedTasks));
        }
    }, []);
    useEffect(() => {
        if (AddValue.length === 0) {
            localStorage.removeItem("tasks");
        } else {
            localStorage.setItem("tasks", JSON.stringify(AddValue));
        }
    }, [AddValue]);

    
    function AddList(event) {
        if (listValue.title != "") {
            setAddValue([...AddValue, listValue]);
            setListValue({ ...listValue, title: "" });
        }
    }
    function createList(event) {
        setListValue({ ...listValue, title: event.target.value, Done: false });
    }

    
    return (
        <AddVal.Provider value={{ AddValue, setAddValue }}>
            <div className="Content">
                <div className="Title">
                    <h1>مهامي</h1>
                    <hr />
                </div>
                <div className="Buttons">
                    <Button variant="outlined" className={filter == "All" ? "PageActive Page" : "Page"} onClick={() => {
                        setFilter("All");
                    }} >الكل</Button>
                    <Button variant="outlined" className={filter == "Done" ? "PageActive Page" : "Page"} onClick={() => {
                        setFilter("Done");
                    }} >منجز</Button>
                    <Button variant="outlined" className={filter == "NotDone" ? "PageActive Page" : "Page"} onClick={() => {
                        setFilter("NotDone");
                    }}>غير منجز</Button>
                </div>
                <ToDoTaks Filtered={Filtered} />
                <div className="AddSec">
                    <TextField
                    value={listValue.title}
                    onChange={createList}
                    id="outlined-basic"
                    label="عنوان المهمة"
                    variant="outlined"
                    className="AddField"/>  
                    <Button onClick={AddList} variant="contained">
                        إضافة
                    </Button>
                </div>
            </div>
        </AddVal.Provider>
    );
}
