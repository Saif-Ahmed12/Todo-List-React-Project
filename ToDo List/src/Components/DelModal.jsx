import * as React from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useContext } from "react";
import { AddVal } from "../Context/AddvalueContex";

export default function DelModal({ open, setOpen, selectedIndex, setMessage, setOpenSnack }) {
  const { AddValue, setAddValue } = useContext(AddVal);
  return (
    <>
      <div>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box className="DelModal">
            <div className="delText">
              <h3>هل أنت متأكد من رغبتك في حذف المهمة؟</h3>
              <blockquote>
                لا يمكنك التراجع عن الحذف في حال اختيار زر حذف
              </blockquote>
            </div>
            <div className="delbtn">
              <Button
                variant="text"
                className="Delbtn Delbtn1"
                onClick={() => setOpen(false)}
              >
                إغلاق
              </Button>
              <Button
                variant="text"
                className="Delbtn Delbtn2"
                onClick={() => {
                  setAddValue(
                    AddValue.filter((_, num) => {
                      return num != selectedIndex;
                    }),
                  );
                  setOpen(false);
                  setOpenSnack(true);
                  setMessage("تم الحذف بنجاح");
                }}
              >
                نعم قم بالحذف
              </Button>
            </div>
          </Box>
        </Modal>
      </div>
    </>
  );
}
