import react, { useState } from "react";
import notecontext from "./notecontext";

const Notestate = (props) => {
  const host = "http://localhost:5000"; //dummy url for edit note apicall
  // const state ={
  //     "name" : "Yash",
  //     "class" : "B"
  // }
  // const [state1, setstate] = useState(state);
  // const update = () => {
  //     setTimeout(() => {
  //         setstate({
  //             "name" : "CodeWithYash",
  //             "class" : "Btech"
  //         })
  //     }, 2000);
  // }
  const notesInitial = [];
  const [notes, setNotes] = useState(notesInitial);

  //get all notes
  const getnotes = async () => {
    //Todo apicall
    const response = await fetch(`${host}/api/notes/fetchallnotes`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "auth-token":localStorage.getItem('token'),
      },
    });
    const json = await response.json();
    console.log(json);
    setNotes(json);
  };

  //add a  note
  const addNote = async (title, description, tag) => {
    //Todo apicall
    const response = await fetch(`${host}/api/notes/addnote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem('token'),
      },
      body: JSON.stringify({ title, description, tag }),
    });
    const note = await response.json();
    setNotes(notes.concat(note));
  };

  // Delete a  note
  const deleteNote = async (id) => {
    //Todo apicall
        const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem('token'),
      },
    });
    const json = await response.json();

    const newNotes = notes.filter((note) => {
      return note._id !== id;
    });
    setNotes(newNotes);
  };

  // Edit a  note
  const editNote = async (id, title, description, tag) => {
    //Todo apicall
    const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem('token'),
      },
      body: JSON.stringify({ title, description, tag }),
    });
    const json = await response.json();

    // logic for editing a note
    const newNotes = notes.map((note) => {
      if (note._id === id) {
        return { ...note, title, description, tag };
      }
      return note;
    });
    setNotes(newNotes);
  };

  return (
    // <notecontext.Provider value={{state: state1, update: update}}> this is for just understanding context api
    <notecontext.Provider
      value={{ notes, setNotes, addNote, deleteNote, editNote , getnotes}}
    >
      {props.children}
    </notecontext.Provider>
  );
};
export default Notestate;
