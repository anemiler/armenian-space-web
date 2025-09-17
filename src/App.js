import React, { useContext } from "react"; // ✅ import useContext
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom"; // ✅ import Navigate
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { Header } from "./pages/Header";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/About";
import { JobListingsPage } from './pages/JobListingsPage';
import { PostJobPage } from './pages/PostJobPage';
import { ContactPage } from './pages/ContactPage';
import './styles/footer.css';
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function NavButton({ to, children }) {
  return (
    <Link to={to} className="nav-button">
      {children}
    </Link>
  );
}

// ✅ PrivateRoute now works because useContext and Navigate are imported
function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div>
          <div className="logo-box">
            <div className="logo-icon">AJ</div>
            <h3 style={{ fontFamily: "var(--font-editorial)" }}>
              ArmenianJobs
            </h3>
          </div>
          <p>
            Connecting the Armenian community with meaningful career opportunities across Los Angeles.
          </p>
          <p className="small-text">
            © 2024 ArmenianJobs. All rights reserved.
          </p>
        </div>

        <div>
          <h4>Job Seekers</h4>
          <ul>
            <li><NavButton to="/jobs">Browse Jobs</NavButton></li>
            <li><button>Career Resources</button></li>
            <li><button>Resume Help</button></li>
            <li><button>Interview Tips</button></li>
          </ul>
        </div>

        <div>
          <h4>Employers</h4>
          <ul>
            <li><NavButton to="/post">Post a Job</NavButton></li>
            <li><button>Pricing</button></li>
            <li><button>Hiring Guide</button></li>
            <li><button>Success Stories</button></li>
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li><NavButton to="/about">About Us</NavButton></li>
            <li><NavButton to="/contact">Contact</NavButton></li>
            <li><button>Privacy Policy</button></li>
            <li><button>Terms of Service</button></li>
          </ul>
        </div>
      </div>

      <div className="bottom-line">
        Made with ❤️ for the Armenian community in Los Angeles
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen animated-gradient">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/jobs" element={<JobListingsPage />} />
            <Route path="/post" element={<PostJobPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/dashboard" 
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } 
            />
          </Routes>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
