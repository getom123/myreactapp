import { lazy } from "react";
import {
  BrowserRouter,
  NavLink,
  Outlet,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
const Form = lazy(() => import("./Form.tsx"));

type isActProps = {
  isActive?: boolean;
};
// Style function for active NavLinks
const navNavLinkStyles = ({ isActive }: isActProps) => ({
  color: isActive ? "#007bff" : "#333",
  textDecoration: isActive ? "none" : "underline",
  fontWeight: isActive ? "bold" : "normal",
  padding: "5px 10px",
});

function Home() {
  return (
    <>
      <h1>Home Page</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam natus
        voluptate error dolor recusandae repellendus sunt sed dolorem dolorum!
        Itaque laudantium amet tenetur eum sit qui assumenda doloribus rem id!
      </p>
    </>
  );
}

function About() {
  return (
    <>
      <h1>About Page</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam natus
        voluptate error dolor recusandae repellendus sunt sed dolorem dolorum!
        Itaque laudantium amet tenetur eum sit qui assumenda doloribus rem id!
      </p>
    </>
  );
}

function Info() {
  const { firstname } = useParams();
  return <h1>Hello, {firstname}!</h1>;
}

function Products() {
  return (
    <div>
      <h1>Products Page</h1>
      <nav style={{ marginBottom: "20px" }}>
        <NavLink to="/products/car" style={navNavLinkStyles}>
          Cars
        </NavLink>
        {""}|{" "}
        <NavLink to="/products/bike" style={navNavLinkStyles}>
          Bikes
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
}

function CarProducts() {
  return (
    <div>
      <h2>Cars</h2>
      <ul>
        <li>Audi</li>
        <li>BMW</li>
        <li>Volvo</li>
      </ul>
    </div>
  );
}

function BikeProducts() {
  return (
    <div>
      <h2>Bikes</h2>
      <ul>
        <li>Yamaha</li>
        <li>Suzuki</li>
        <li>Honda</li>
      </ul>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" style={navNavLinkStyles}>
          Home
        </NavLink>
        <NavLink to="/form" style={navNavLinkStyles}>
          Form
        </NavLink>
        <NavLink to="/products" style={navNavLinkStyles}>
          Products
        </NavLink>
        <NavLink to="/about" style={navNavLinkStyles}>
          About
        </NavLink>
        <NavLink to="/info/getom" style={navNavLinkStyles}>
          Info Getom
        </NavLink>
        <NavLink to="/info/hidev" style={navNavLinkStyles}>
          Info Hi-dev
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/form" element={<Form />} />

        <Route path="/products" element={<Products />}>
          <Route path="car" element={<CarProducts />} />
          <Route path="bike" element={<BikeProducts />} />
        </Route>

        <Route path="/about" element={<About />} />

        <Route path="/info/:firstname" element={<Info />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
