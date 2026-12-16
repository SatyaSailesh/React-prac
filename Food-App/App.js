import React from 'react'
import ReactDOM from 'react-dom/client'
import "./index.css"
const Header=()=>{
  return(
    <div className="header">
      <div className="logo-container">
        <img className="logo" src="https://cdn.dribbble.com/userupload/22636569/file/original-6e345e102a5f8c975b24b3268bf5c22e.jpg?resize=752x&vertical=center" />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

  const styleCard={
    backgroundColor:" #f0f0f0",
    padding: "20px",
    borderRadius: "10px"
  }
  const RestaurantCard=(props)=>{
    //console.log(props);
     
    return(
      <div className="res-card" style={styleCard}>
        <img className="res-logo" 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuKBlZd3QOhBs-VJgBRSZ0A7vJDaiIY3Zgi4nAVb2oJxBpFVuM34xod-3aFZJJZtYdcza6Q4MeSY6wFkV4QDEp5IyKGbbeMtqfyoiUms30&s=10"
        alt= "reslogo" />
        <h3>{props.resName}</h3>
        <h4>{props.cusine}</h4>
        <h4 className="rating"> ⭐ 4.4 stars</h4>
        <h5 className="duration">38 min</h5>
      </div>
    );
  };
const Body=()=>{
  return(
    <div className="body">
        <div className="search">Search</div>
        <div className="res-container">
          {/* //restaurant cards will be displayed here */}
          <RestaurantCard 
           resName="Meghana Foods"
           cusine="Biryani,Asian"
           />
          <RestaurantCard
           resName="KFC" cusine="Burger,Fast Food"/>
         
        </div>
    </div>
  )
}
const App=()=>{
  return(
    <div className="app">
        <Header/>
        <Body/>
    </div>
  );
};

const root= ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);