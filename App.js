    import React from "react";
    import ReactDOM from "react-dom/client"
   // <div id="parent">
    //   <div id="child">
    //     <h1>Heading</h1>
    //     </div>
    //   </div>
    // </div>
  
    // the same way of creating nested elements using react is as follows

   
    const parent = React.createElement("div",{id:"parent"},
        React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"I am h1 tag"),
         React.createElement("h2",{},"I am h2 tag")
        ]
      )
    );
    // const heading=React.createElement("h1",
    //   {id:"heading"},
    //   "Hello World using React"); // so till here only object is created but not rendered in the browser

      //console.log(heading); // this will print the object in the console
      const root=ReactDOM.createRoot(document.getElementById("root"));// this will create a root in the browser where we can render our object
      root.render(parent); // this will render the object in the browser