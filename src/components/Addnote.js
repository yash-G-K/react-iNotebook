import React from 'react'
import { useContext , useState} from 'react';
import notecontext from '../context/notecontext';

const Addnote = (props) => {
    const context = useContext(notecontext);
    const {addNote } = context;
    const [note, setNote] = React.useState({title:"", desc:"", tag:""})
    
    const handleclick = (e)=>{
        e.preventDefault();
        addNote(note.title, note.desc, note.tag);
        setNote({title:"", desc:"", tag:""});
        props.showalert("Note added successfully", "success");
    }
    const onChange = (e)=>{
        setNote({...note, [e.target.name]: e.target.value})
        }

  return (
       <div className="container">
      <h3>Add a Note </h3>
      <form>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">Title</label>
    <input type="text" className="form-control" id="title" name="title" value={note.title} onChange={onChange} minLength={3} required/>
  </div>
  <div className="mb-3">
    <label htmlFor="desc" className="form-label">Description</label>
    <input type="text" className="form-control" id="desc" name='desc' value={note.desc} onChange={onChange} minLength={5} required/>
  </div>
  <div className="mb-3">
    <label htmlFor="tag" className="form-label">Tag</label>
    <input type="text" className="form-control" id="tag" name='tag' value={note.tag} onChange={onChange}/>
  </div>
  <button disabled={note.title.length<3 || note.desc.length<5} type="submit" className="btn btn-primary" onClick = {handleclick} >Add Note</button>
</form>
    </div>
  )
}

export default Addnote
