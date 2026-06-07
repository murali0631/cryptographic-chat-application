import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-card">



        <p>
          Secure End-to-End Encrypted Messaging
        </p>
        <div className="logo">
         🔐 Chunchuu Chat
        </div>
        <div className="home-buttons">
          <Link to="/login">
            <button>Login</button>
          </Link>

          <Link to="/register">
            <button>Register</button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Home;