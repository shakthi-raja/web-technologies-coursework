import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useRef,
} from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import {
  BrowserRouter,
  NavLink,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

//---------------------------------------
// Direct JSX rendering
//---------------------------------------
const element = (
  <div>
    <h3>Hello, JSX!</h3>
    <p>2 + 2 = {2 + 2}</p>
  </div>
);
ReactDOM.createRoot(document.getElementById("root1")).render(element);

//---------------------------------------
// Functional Component
//---------------------------------------
function Student1() {
  const name: string = "SR";
  const course: string = "CSE";
  const semester: number = 3;

  return (
    <div>
      <h3>Student Information</h3>
      <p>Name: {name}</p>
      <p>Course: {course}</p>
      <p>Semester: {semester}</p>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root2") as HTMLElement).render(
  <Student1 />,
);

//---------------------------------------
// Props
//---------------------------------------
function Student2(props) {
  return (
    <div>
      <h3>Student Information</h3>
      <p>Name: {props.name}</p>
      <p>Course: {props.course}</p>
      <p>Semester: {props.semester}</p>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root3") as HTMLElement).render(
  <Student2 name="SR" course="WT" semester={3} />,
);

//---------------------------------------
// Inline css
//---------------------------------------
function Student3(props) {
  return (
    <div>
      <h3 style={{ color: "red" }}>Student Information</h3>
      <p style={{ padding: 10, color: "blue", backgroundColor: "lightgray" }}>
        Name: {props.name}
      </p>
      <p style={{ padding: 10, color: "blue", backgroundColor: "lightgray" }}>
        Course: {props.course}
      </p>
      <p style={{ padding: 10, color: "blue", backgroundColor: "lightgray" }}>
        Semester: {props.semester}
      </p>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root4") as HTMLElement).render(
  <Student3 name="SR" course="WT" semester={3} />,
);

//---------------------------------------
// External css
//---------------------------------------
function Student4(props) {
  return (
    <div>
      <h3>Student Information</h3>
      <p className="cls01">Name: {props.name}</p>
      <p className="cls01">Course: {props.course}</p>
      <p className="cls01">Semester: {props.semester}</p>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root5") as HTMLElement).render(
  <Student4 name="SR" course="WT" semester={3} />,
);

//---------------------------------------
// Complex Components
//---------------------------------------
function DisplayImage1() {
  return (
    <div>
      <img src="/bg.png" alt="background image" width="400"></img>
    </div>
  );
}
function DisplayCaption1() {
  return (
    <div>
      <p>This is a caption for the image</p>
    </div>
  );
}
function DisplayLink1() {
  return (
    <div>
      <a href="https://www.google.com" target="_blank">
        Click Here
      </a>
    </div>
  );
}
function Result1() {
  return (
    <div>
      <DisplayImage1 />
      <DisplayCaption1 />
      <DisplayLink1 />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root6") as HTMLElement).render(
  <Result1 />,
);

//---------------------------------------
// Complex Components with props passed individually
//---------------------------------------
function DisplayImage2({ src }) {
  return (
    <div>
      <img src={src} alt="background image" width="400"></img>
    </div>
  );
}
function DisplayCaption2({ caption }) {
  return (
    <div>
      <p>{caption}</p>
    </div>
  );
}
function DisplayLink2({ link, linkText }) {
  return (
    <div>
      <a href={link} target="_blank">
        {linkText}
      </a>
    </div>
  );
}
function Result2({ src, link, caption, linkText }) {
  return (
    <div>
      <DisplayImage2 src={src} />
      <DisplayCaption2 caption={caption} />
      <DisplayLink2 link={link} linkText={linkText} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root7") as HTMLElement).render(
  <Result2
    src="/bg.png"
    link="https://google.com"
    caption="This is a caption"
    linkText="Click Here"
  />,
);

//---------------------------------------
// Complex Components with props and spread operator
//---------------------------------------
function DisplayImage3({ src }) {
  return (
    <div>
      <img src={src} alt="background image" width="400"></img>
    </div>
  );
}
function DisplayCaption3({ caption }) {
  return (
    <div>
      <p>{caption}</p>
    </div>
  );
}
function DisplayLink3({ link, linkText }) {
  return (
    <div>
      <a href={link} target="_blank">
        {linkText}
      </a>
    </div>
  );
}
function Result3(props) {
  return (
    <div>
      <DisplayImage3 {...props} />
      <DisplayCaption3 {...props} />
      <DisplayLink3 {...props} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root8") as HTMLElement).render(
  <Result3
    src="/bg.png"
    link="https://google.com"
    caption="This is a caption"
    linkText="Click Here"
  />,
);

//---------------------------------------
// Keys
//---------------------------------------
function Stuff() {
  return [<p key="01">One</p>, <p key="02">Two</p>, <p key="03">Three</p>];
}
const root = ReactDOM.createRoot(
  document.getElementById("root9") as HTMLElement,
);
root.render(<Stuff />);

//---------------------------------------
// Keys with Map (Names)
//---------------------------------------
function NameList() {
  const names = ["Batman", "Ironman", "Spiderman"];

  return (
    <ul>
      {names.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
  );
}
ReactDOM.createRoot(document.getElementById("root10") as HTMLElement).render(
  <NameList />,
);

//---------------------------------------
// Keys with Map (Numbers)
//---------------------------------------
function NumberList(props) {
  const numbers = props.numbers;

  const listItems = numbers.map((num) => (
    <li key={num.toString()}>{num * 2}</li>
  ));
  return <ul>{listItems}</ul>;
}
ReactDOM.createRoot(document.getElementById("root11") as HTMLElement).render(
  <NumberList numbers={[1, 2, 3, 4, 5]} />,
);

//---------------------------------------
// Synthetic Event Handler - Simple Counter
//---------------------------------------
function Counter1() {
  let count = 0;

  function handleClick() {
    count++;
    document.getElementById("countValue").innerHTML = count;
  }

  return (
    <div>
      <h3>Counter:</h3>
      <p id="countValue">{count}</p>
      <button onClick={handleClick}>+</button>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root12") as HTMLElement).render(
  <Counter1 />,
);

//---------------------------------------
// Synthetic Event Handler - Toggle Text
//---------------------------------------
function ToggleText() {
  let isVisible = true;

  function toggle() {
    isVisible = !isVisible;
    document.getElementById("message").textContent = isVisible
      ? "Hello, React!"
      : "";
  }

  return (
    <div>
      <h3>Toggle Text</h3>
      <p id="message">Hello, React!</p>
      <button onClick={toggle}>Show/Hide</button>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root13") as HTMLElement).render(
  <ToggleText />,
);

//---------------------------------------
// React Hooks - useState
//---------------------------------------
function FavoriteColor() {
  const [color, setColor] = useState("");

  return (
    <div>
      <h3>My favourite color is {color}</h3>
      <button onClick={() => setColor("Blue")}>Color 1</button>
      <button onClick={() => setColor("Red")}>Color 2</button>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root14") as HTMLElement).render(
  <FavoriteColor />,
);

//---------------------------------------
// useState Counter
//---------------------------------------
function Counter2() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Counter:</h3>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root15") as HTMLElement).render(
  <Counter2 />,
);

//---------------------------------------
// useEffect(fn(),Dependency) -> dependency is optional
//---------------------------------------
function Timer1() {
  const [count, setCount] = useState(0);

  // Case 1: Run on every render
  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  });
  return <h3>I've rendered {count} times!</h3>;
}
ReactDOM.createRoot(document.getElementById("root16") as HTMLElement).render(
  <Timer1 />,
);

//---------------------------------------
// useEffect -> dependency - []
//---------------------------------------
function Timer2() {
  const [count, setCount] = useState(0);

  // Case 2: Run only on first render
  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  }, []);
  return <h3>I've rendered {count} times!</h3>;
}
ReactDOM.createRoot(document.getElementById("root17") as HTMLElement).render(
  <Timer2 />,
);

//---------------------------------------
// useEffect -> dependency - [props]
//---------------------------------------
function Timer3() {
  const [count, setCount] = useState(0);

  // Case 3: Run only when certain values change
  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  }, [count]);
  return <h3>I've rendered {count} times!</h3>;
}
ReactDOM.createRoot(document.getElementById("root18") as HTMLElement).render(
  <Timer3 />,
);

//---------------------------------------
// useContext - Create Context - .Provider
//---------------------------------------
const UserContext = createContext();

function Component1() {
  const [user, setUser] = useState("SR");
  return (
    <UserContext.Provider value={user}>
      <h3>Hello {user}!</h3>
      <Component2 />
    </UserContext.Provider>
  );
}
function Component2() {
  return (
    <div>
      <h3>Component 2</h3>
      <Component3 />
    </div>
  );
}
function Component3() {
  const user = useContext(UserContext);
  return (
    <div>
      <h3>Component 3</h3>
      <h3>Hello {user} again!</h3>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root19") as HTMLElement).render(
  <Component1 />,
);

//---------------------------------------
// useRef
//---------------------------------------
function App1() {
  const [inputValue, setInputValue] = useState("");
  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });

  return (
    <>
      <p>Type in the input field</p>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h3>Render Count: {count.current}</h3>
    </>
  );
}
ReactDOM.createRoot(document.getElementById("root20") as HTMLElement).render(
  <App1 />,
);

//---------------------------------------
// useReducer
//---------------------------------------
function reducer(state, action) {
  switch (action.type) {
    case "increment_age":
      return { age: state.age + 1 };
    case "decrement_age":
      return { age: state.age - 1 };
    case "reset_age":
      return { age: (state.age = 42) };
    default:
      return state;
  }
}
function AgeCounter() {
  const [state, dispatch] = React.useReducer(reducer, { age: 42 });
  return (
    <div>
      <p>Age: {state.age}</p>
      <button onClick={() => dispatch({ type: "increment_age" })}>
        Increment Age
      </button>
      <button onClick={() => dispatch({ type: "decrement_age" })}>
        Decrement Age
      </button>
      <button onClick={() => dispatch({ type: "reset_age" })}>Reset Age</button>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root21") as HTMLElement).render(
  <AgeCounter />,
);

//---------------------------------------
// useState in Form
//---------------------------------------
function MyForm() {
  const [name, setName] = useState("");

  return (
    <form>
      <label>
        Enter Your name:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  );
}
ReactDOM.createRoot(document.getElementById("root22") as HTMLElement).render(
  <MyForm />,
);

//---------------------------------------
// React Router DOM
//---------------------------------------
function Home1() {
  return <h3>This is a home page</h3>;
}
function About1() {
  return <h3>This is an about us page</h3>;
}
function Contact1() {
  return <h3>This is a contact us page</h3>;
}
function Students1() {
  return <h3>Students Page</h3>;
}
function Students3sem1() {
  return <h3>3rd sem</h3>;
}
function App2() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/">Home</NavLink> | <NavLink to="/about">About</NavLink> |{" "}
        <NavLink to="/contact">Contact</NavLink> |{" "}
        <NavLink to="/students">Students</NavLink> |{" "}
        <NavLink to="/students/3sem">3rd Sem</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home1 />} />
        <Route path="/about" element={<About1 />} />
        <Route path="/contact" element={<Contact1 />} />
        <Route path="/students" element={<Students1 />} />
        <Route path="/students/3sem" element={<Students3sem1 />} />
      </Routes>
    </BrowserRouter>
  );
}
ReactDOM.createRoot(document.getElementById("root23") as HTMLElement).render(
  <App2 />,
);

//---------------------------------------
// Nested React Router DOM
//---------------------------------------
function Home2() {
  return <h3>This is a home page</h3>;
}
function About2() {
  return <h3>This is an about us page</h3>;
}
function Contact2() {
  return <h3>This is a contact us page</h3>;
}
function Students2() {
  return (
    <>
      <h3>Students Page</h3>

      {/* Links to nested routes */}
      <nav>
        <NavLink to="3sem2">3rd Sem</NavLink>
      </nav>

      {/* Outlet renders nested routes */}
      <Outlet />
    </>
  );
}
function Students3sem2() {
  return <h3>3rd sem</h3>;
}
function AppNested() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/">Home</NavLink> | <NavLink to="/about">About</NavLink> |{" "}
        <NavLink to="/contact">Contact</NavLink> |{" "}
        <NavLink to="/students">Students</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home2 />} />
        <Route path="/about" element={<About2 />} />
        <Route path="/contact" element={<Contact2 />} />

        {/* PARENT ROUTE */}
        <Route path="/students" element={<Students2 />}>
          {/* NESTED ROUTE */}
          <Route path="3sem2" element={<Students3sem2 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
ReactDOM.createRoot(document.getElementById("root24") as HTMLElement).render(
  <AppNested />,
);
