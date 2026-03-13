import "./Header.css"
import { Link } from "react-router-dom";
function Header() {
  return (
    <div className="App-Header">
      <h1>My Store</h1>
      <li>< Link to="/">Home</Link></li>
        <li>< Link to="/cart">Cart</Link></li>
          <li>< Link to="/orders">Orders</Link></li>
            <li>< Link to="/login">Login</Link></li>
              <li>< Link to="/logout">Logout</Link></li>
     
    </div>
  );
}
export default Header;