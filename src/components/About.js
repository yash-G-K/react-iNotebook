import React from 'react'
// import notecontext from '../context/notecontext';
// import { useEffect } from 'react';

const About = () =>  {
  //this is how we can use context api in functional component8
  //  const a = React.useContext(notecontext);
  //  useEffect(() => {
  //   a.update();
  //  }, [a]);
  return (
    <div>
       this is about component
      {/* <p>{a.state.name} and class is {a.state.class}</p> */}
    </div>
  )
}
export default About
