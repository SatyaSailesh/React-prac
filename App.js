    import React from "react";
    import ReactDOM from "react-dom/client"
    // foundation for react

    // const heading=React.createElement("h1", {id: "heading"},"Hello React");

    // now using jsx
    //jsx (transpiled to js before it goes into the js engine ) it is done with the help of bundlers like parcel, webpack etc
    // the parcel give the jsx to babel which transpiles it to js and then it goes to the js engine
    //const jsxheading=<h1 className="head" tabIndex="1">Hii this is using JSX</h1> -- this is for single line jsx

    const elem=<span>This is a React element inside react element</span>
    const jsxheading=(
      <h1 className="head" tabIndex="5">
        {elem}
        Hii this is using JSX , this is an react element
      </h1>
    );
    //React Component
    //React Component is a function which returns JSX
    const Headingcomponent=()=>{
      return (
        <h1 className="head" tabIndex="5">
          Hii this is using JSX from React Component
        </h1>
      )
    }
    //some other examples of the react component
    const fn=()=> true;
    //or this can also be written as
    const Fn1=()=>{
      return ( 
        <div id="Container">
          <Headingcomponent/>  
          <h2 className="sub-heading">This is using return statement</h2>
        </div>
      )
    };
    // The above function can also be written without the return statement as it is a single line function
    const Fn2=()=>(
    <div id="Container">
      <Headingcomponent /> 
      <h2 className="sub-heading"> This is without return statement </h2>
    </div>
    );

    //we can also use normal function as a component also 
    // so example of normal function as a component without arrow function
    const Fn3=function(){
      return (
        <div id="Container">
          <Headingcomponent />
          <h2 className="sub-heading"> This is using normal function </h2>
        </div>
      )
    };

    const number=1000;
    const Fn4=()=>(
      <div id="Container">
        {/* this is a comment */}
        {/*inside the below curly braces {}, we can write any js expression and it will be evaluated and the result will be displayed in the browser*/}
        <h1>{number}</h1>
        <h2>{300+500}</h2>
        {console.log("this is a console log inside the curly braces")}
        {/* now here we can also put react elements inside the curly braces and they will be evaluated and displayed in the browser */}
        <div>{jsxheading}</div >
        <h1 className="head" tabIndex="5"> To see how curly braces work in JSX </h1>
      </div>
    );
    //console.log(jsxheading);
    const root=ReactDOM.createRoot(document.getElementById("root"));
    root.render(jsxheading);
    root.render(<Fn4/>);
    