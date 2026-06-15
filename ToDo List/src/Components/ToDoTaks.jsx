import * as React from "react";
import { useContext } from "react";
import { AddVal } from "../Context/AddvalueContex";
import DoneOutlinedIcon from "@mui/icons-material/DoneOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import DelModal from "./DelModal";
import EditModal from "./EditModal";
import Snackbar from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";

export default function ToDoTaks({Filtered}) {
    const { AddValue, setAddValue } = useContext(AddVal);
    const [open, setOpen] = React.useState(false);
    const [openEdit, setOpenEdit] = React.useState(false);
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const [openSnack, setOpenSnack] = React.useState(false);
    const [Message, setMessage] = React.useState("");
    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpenSnack(false);
    };
    return (
        <>
        {Filtered.map((value, index) => {
                return (
                    <div key={index}>
                        <div className="List">
                            <div className="ListText">
                                <h3>{value.title}</h3>
                                <p>{value.Desc}</p>
                            </div>
                            <div className="IconText">
                                <DoneOutlinedIcon className={value.Done == true? "Done activeDone" : "Done "} onClick={() => {;
                                    setAddValue(AddValue.map((Task , inde) => {
                                        if(inde == index) {
                                            return(
                                                    {...Task , Done: !Task.Done}
                                                )
                                        }
                                        return Task
                                    }))
                                    setOpenSnack(true);
                                    setMessage("تم التحديث بنجاح");
                                }} />
                                <EditOutlinedIcon className="Edit" onClick={() => {
                                    setSelectedIndex(index);
                                    setOpenEdit(true);
                                    setMessage("تم التعديل بنجاح");  
                                }} />
                                <DeleteOutlineOutlinedIcon className="Delete" onClick={() => {
                                    setSelectedIndex(index);
                                    setOpen(true);
                                    setMessage("تم الحذف بنجاح");
                                }} />
                            </div>
                        </div>
                        <DelModal open={open} setOpen={setOpen} selectedIndex={selectedIndex} setMessage={setMessage} setOpenSnack={setOpenSnack} />
                        <EditModal openEdit={openEdit} setOpenEdit={setOpenEdit} selectedIndex={selectedIndex} setMessage={setMessage} setOpenSnack={setOpenSnack}/>
                    </div>
                    );
            })}
            <Snackbar
                open={openSnack}
                autoHideDuration={2000}
                onClose={handleClose}
            >
                <Alert severity="success" className='UpdateAlert'>{Message}</Alert>
            </Snackbar>
        </>
    );
}
