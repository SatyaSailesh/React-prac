import React from 'react';
import ReactDOM from 'react-dom/client';
import "./index.css";

const Header=()=>{
  return(
    <div className="header">
         <div className="logo"> MyLogo</div>
          <div className="searchcontainer">
            {/* search bar is placed in the middle */}
            <input 
            type="text"
            className="search-bar"
            placeholder="Search ..."
            />
          </div>
          {/* now we are going to put user icons */}
          <div className="user-icon">
            <img 
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="user"
            />
          </div>
    </div>
  );
};


const root= ReactDOM.createRoot(document.getElementById("root"));
root.render(<Header/>);
