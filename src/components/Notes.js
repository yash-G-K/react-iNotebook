import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import notecontext from "../context/notecontext";
import Noteitem from "./noteitem";
import Addnote from "./Addnote";

const Notes = (props) => {
  const context = useContext(notecontext);
  const { notes, getnotes, editNote } = context;
  let navigate = useNavigate();
  
  useEffect(() => {
    if (localStorage.getItem('token')) {
      getnotes();
    } else {
      navigate("/login");
    }
  }, []);

  const updatenote = (currentnote) => {
    console.log("updating note", currentnote);
    ref.current.click();
    setNote({
      id: currentnote._id,
      etitle: currentnote.title,
      edesc: currentnote.description,
      etag: currentnote.tag,
    });
  };

  const [note, setNote] = useState({ id: "", etitle: "", edesc: "", etag: "" });
  const ref = useRef(null);
  const refClose = useRef(null);
  const handleclick = (e) => {
    console.log("updating the note...", note);
    editNote(note.id, note.etitle, note.edesc, note.etag);
    refClose.current.click();
    props.showalert("Note updated successfully", "success");
    // addNote(note.title, note.desc, note.tag);
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Addnote showalert={props.showalert}/>
      <button
        ref={ref}
        type="button"
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      ></button>

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Edit Note
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="etitle" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="etitle"
                    name="etitle"
                    value={note.etitle}
                    onChange={onChange}
                    minLength={3}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="edesc" className="form-label">
                    Description
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="edesc"
                    name="edesc"
                    value={note.edesc}
                    onChange={onChange}
                    minLength={5}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="etag" className="form-label">
                    Tag
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="etag"
                    name="etag"
                    value={note.etag}
                    onChange={onChange}
                  />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                ref={refClose}
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleclick}
                disabled={note.etitle.length<3 || note.edesc.length<5}
                className="btn btn-primary"
              >
                Update note
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="container my-3">
        <h3>Your notes</h3>
        <div className="container">
          {notes.length===0 && 'No Notes to display'}
        </div>
        <div className="row">
          {notes.map((note) => {
            return (
              <Noteitem note={note} key={note._id} updatenote={updatenote} showalert={props.showalert}/>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Notes;
