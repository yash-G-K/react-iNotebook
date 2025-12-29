import React , {useContext} from "react";
import notecontext from "../context/notecontext";


const Noteitem = (props) => {
  const context = useContext(notecontext);
  const {deleteNote} = context;
  const {note , updatenote} = props;  
  return (
    <div className="col-md-3">
      <div className="card">
        <div className="card-body">
            <div className="d flex align-items-center justify-content-between">
          <h5 className="card-title">{note.title}</h5>
          <p className="card-text">
            {note.description}
          </p>
            <i className="fas fa-trash-alt" onClick={() => {deleteNote(note._id); props.showalert("Note deleted successfully", "success");}}></i>
            <i className="fas fa-edit mx-2" onClick={() => {updatenote(note)}}></i>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Noteitem;
