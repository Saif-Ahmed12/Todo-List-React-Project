import { useContext, useState } from "react";
import { AddVal } from "../Context/AddvalueContex";
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import TextField from "@mui/material/TextField";

export default function EditModal({openEdit , setOpenEdit , selectedIndex , setMessage , setOpenSnack}) {
    const { AddValue, setAddValue } = useContext(AddVal);
    const [TempVal, setTempVal] = useState({ Head: "", Content: "" });
    return (
        <div>
            <Modal
            open={openEdit}
            onClose={() => setOpenEdit(false)}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description">
                <Box className='EditModal'>
                    <h3>تعديل المهمة</h3>
                    <div className="EditModalField">
                        <TextField id="standard-basic" defaultValue={AddValue[selectedIndex] != undefined ? AddValue[selectedIndex].title : "" } onChange={(event) => {
                            setTempVal({...TempVal, Head: event.target.value})
                        }} label="العنوان" variant="standard" className='editField' />
                        <TextField id="standard-basic" defaultValue={AddValue[selectedIndex] != undefined ? AddValue[selectedIndex].Desc : ""} onChange={(event) => {
                            setTempVal({...TempVal, Content: event.target.value})
                        }} label="التفاصيل" variant="standard" className='editField' />
                    </div>
                    <div className="EditModalbtn">
                        <Button variant="text" className="editbtn editbtn1" onClick={() => {
                            if(TempVal.Head != "" && TempVal.Content != "") {
                                setAddValue(AddValue.map((Task , inde) => {
                                    if(inde == selectedIndex) {
                                        return(
                                            {...Task, title: TempVal.Head , Desc: TempVal.Content}
                                        )
                                    }
                                    return Task;
                                }))
                                setTempVal({Head: "", Content: ""})
                            }
                            else if(TempVal.Head != "" && TempVal.Content == "") {
                                setAddValue(AddValue.map((Task , inde) => {
                                    if(inde == selectedIndex) {
                                        return(
                                            {...Task , title: TempVal.Head}
                                        )
                                    }
                                    return Task;
                                }))
                                setTempVal({...TempVal, Head: ""})
                            }
                            else if(TempVal.Head == "" && TempVal.Content != "") {
                                setAddValue(AddValue.map((Task , inde) => {
                                    if(inde == selectedIndex) {
                                        return(
                                                {...Task , Desc: TempVal.Content}
                                            )
                                    }
                                    return Task;
                                }))
                                setTempVal({ ...TempVal, Content: "" });
                            }
                            setOpenEdit(false);
                            setOpenSnack(true);
                            setMessage("تم التعديل بنجاح")
                        }}>تعديل</Button>

                        <Button variant="text" className="editbtn editbtn2" onClick={() => {
                            setTempVal({Head: "", Content: ""})                            
                            setOpenEdit(false)
                            }}>إلغاء</Button>
                    </div>
                </Box>
            </Modal>
        </div>
    );
}
