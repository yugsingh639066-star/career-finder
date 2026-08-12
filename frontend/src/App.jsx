import { useEffect, useState } from "react";
import "./App.css";
import Quiz from "./Quiz";

function App() {
  const [page, setPage] = useState("home");
  const [career, setCareer] = useState("");
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Admin
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  // Career form
  const [form, setForm] = useState({
    title: "",
    description: "",
    skills: "",
    salary: "",
    roadmap: "",
  });

  // =========================
  // GET CAREERS FROM MONGODB
  // =========================

  const fetchCareers = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/careers"
      );

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      setCareers(data);
    } catch (error) {
      console.log("Error fetching careers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  // =========================
  // QUIZ RESULT
  // =========================

  const showResult = (result) => {
    setCareer(result);
    setPage("result");
  };

  // =========================
  // CAREER DETAILS
  // =========================

  const showCareerDetails = (item) => {
    setSelectedCareer(item);
    setPage("details");
  };

  // =========================
  // CAREER ICON
  // =========================

  const getCareerIcon = (title) => {
    const icons = {
      "Web Developer": "💻",
      "Python Developer": "🐍",
      "Software Tester": "🧪",
      "Data Analyst": "📊",
      "Frontend Developer": "🎨",
      "Backend Developer": "⚙️",
      "UI/UX Designer": "🎨",
      "Cyber Security Analyst": "🔐",
      "Cloud Engineer": "☁️",
      "Java Developer": "☕",
      "AI Developer": "🤖",
    };

    return icons[title] || "💼";
  };

  // =========================
  // SEARCH
  // =========================

  const filteredCareers = careers.filter((item) => {
    const search = searchTerm.toLowerCase();

    return (
      item.title.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search) ||
      item.skills.some((skill) =>
        skill.toLowerCase().includes(search)
      )
    );
  });

  // =========================
  // ADMIN LOGIN
  // =========================

  const handleAdminLogin = (e) => {
    e.preventDefault();

    if (adminPassword === "admin123") {
      setAdminLoggedIn(true);
      setAdminError("");
    } else {
      setAdminError("Wrong password!");
    }
  };

  // =========================
  // FORM CHANGE
  // =========================

  const handleFormChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // ADD CAREER
  // =========================

  const addCareer = async (e) => {
    e.preventDefault();

    // Check empty fields
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.skills.trim() ||
      !form.salary.trim() ||
      !form.roadmap.trim()
    ) {
      alert("Please fill all fields.");
      return;
    }

    const newCareer = {
      title: form.title.trim(),
      description: form.description.trim(),

      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill !== ""),

      salary: form.salary.trim(),
      roadmap: form.roadmap.trim(),
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/careers",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(newCareer),
        }
      );

      // Get response as text first
      const text = await response.text();

      let data = {};

      try {
        data = JSON.parse(text);
      } catch {
        data = {
          message: text || "Server returned an invalid response.",
        };
      }

      // Server error
      if (!response.ok) {
        console.log("Backend error:", data);

        alert(
          data.message ||
            `Failed to add career. Status: ${response.status}`
        );

        return;
      }

      // Success
      alert("Career added successfully! 🎉");

      // Clear form
      setForm({
        title: "",
        description: "",
        skills: "",
        salary: "",
        roadmap: "",
      });

      // Refresh careers
      await fetchCareers();
    } catch (error) {
      console.log("ADD CAREER ERROR:", error);

      alert(
        "Cannot connect to backend.\n\n" +
          "Make sure backend is running on:\n" +
          "http://localhost:5000"
      );
    }
  };

  // =========================
  // DELETE CAREER
  // =========================

  const deleteCareer = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this career?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/careers/${id}`,
        {
          method: "DELETE",
        }
      );

      const text = await response.text();

      let data = {};

      try {
        data = JSON.parse(text);
      } catch {
        data = {
          message: text || "Invalid server response.",
        };
      }

      if (!response.ok) {
        alert(
          data.message ||
            `Failed to delete career. Status: ${response.status}`
        );

        return;
      }

      alert("Career deleted successfully! 🗑️");

      fetchCareers();
    } catch (error) {
      console.log("DELETE ERROR:", error);

      alert(
        "Cannot connect to backend.\n\n" +
          "Make sure backend is running."
      );
    }
  };

  // =====================================================
  // CAREER DETAILS PAGE
  // =====================================================

  if (page === "details" && selectedCareer) {
    return (
      <div className="result-page">

        <h1>Career Details 💼</h1>

        <div className="result-card">

          <div className="result-icon">
            {getCareerIcon(selectedCareer.title)}
          </div>

          <h2>{selectedCareer.title}</h2>

          <p className="result-description">
            {selectedCareer.description}
          </p>

          <div className="result-section">

            <h3>💼 What does this job involve?</h3>

            <p>
              A {selectedCareer.title} works on
              technology-related projects and uses
              their skills to solve real-world problems.
            </p>

            <p>
              To build a career in this field, learn
              the required skills, create projects and
              gain practical experience.
            </p>

          </div>

          <div className="result-section">

            <h3>🛠️ Required Skills</h3>

            <div className="skills">

              {selectedCareer.skills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}

            </div>

          </div>

          <div className="result-section">

            <h3>💰 Salary</h3>

            <p>{selectedCareer.salary}</p>

          </div>

          <div className="result-section">

            <h3>📚 Career Roadmap</h3>

            <p>{selectedCareer.roadmap}</p>

          </div>

          <button
            onClick={() => setPage("careers")}
          >
            🔙 Back to Careers
          </button>

        </div>

      </div>
    );
  }

  // =====================================================
  // QUIZ RESULT PAGE
  // =====================================================

  if (page === "result") {

    const result = careers.find(
      (item) => item.title === career
    );

    return (
      <div className="result-page">

        <h1>Your Recommended Career 🎯</h1>

        {result ? (

          <div className="result-card">

            <div className="result-icon">
              {getCareerIcon(result.title)}
            </div>

            <h2>{result.title}</h2>

            <p className="result-description">
              Based on your quiz answers, this career
              may be a good match for your interests.
            </p>

            <div className="result-section">

              <h3>🛠️ Required Skills</h3>

              <div className="skills">

                {result.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}

              </div>

            </div>

            <div className="result-section">

              <h3>💰 Starting Salary</h3>

              <p>{result.salary}</p>

            </div>

            <div className="result-section">

              <h3>📚 Career Roadmap</h3>

              <p>{result.roadmap}</p>

            </div>

            <button
              onClick={() => setPage("quiz")}
            >
              🔄 Retake Quiz
            </button>

            <button
              className="home-button"
              onClick={() => setPage("home")}
            >
              🏠 Back to Home
            </button>

          </div>

        ) : (

          <div className="result-card">

            <h2>Career information not found.</h2>

            <p>
              Please make sure the career exists in
              the database.
            </p>

            <button
              onClick={() => setPage("careers")}
            >
              🔙 Back to Careers
            </button>

          </div>

        )}

      </div>
    );
  }

  // =====================================================
  // QUIZ PAGE
  // =====================================================

  if (page === "quiz") {
    return (
      <Quiz onResult={showResult} />
    );
  }

  // =====================================================
  // ADMIN PAGE
  // =====================================================

  if (page === "admin") {

    // ADMIN LOGIN
    if (!adminLoggedIn) {

      return (
        <div className="admin-page">

          <div className="admin-login">

            <div className="admin-icon">
              🔐
            </div>

            <h1>Admin Panel</h1>

            <p>
              Login to manage Career Finder
            </p>

            <form onSubmit={handleAdminLogin}>

              <input
                type="password"
                placeholder="Enter admin password"
                value={adminPassword}
                onChange={(e) =>
                  setAdminPassword(e.target.value)
                }
              />

              <button type="submit">
                🔓 Login
              </button>

            </form>

            {adminError && (
              <p className="admin-error">
                {adminError}
              </p>
            )}

            <button
              className="back-button"
              onClick={() => setPage("home")}
            >
              🏠 Back to Home
            </button>

          </div>

        </div>
      );
    }

    // ADMIN DASHBOARD

    return (
      <div className="admin-page">

        <div className="admin-dashboard">

          <div className="admin-header">

            <div>

              <h1>
                Admin Dashboard 🔐
              </h1>

              <p>
                Manage careers in your
                Career Finder database.
              </p>

            </div>

            <button
              onClick={() => {
                setAdminLoggedIn(false);
                setAdminPassword("");
              }}
            >
              Logout
            </button>

          </div>

          {/* ADD CAREER */}

          <div className="admin-form-card">

            <h2>
              ➕ Add New Career
            </h2>

            <form onSubmit={addCareer}>

              <input
                name="title"
                placeholder="Career title"
                value={form.title}
                onChange={handleFormChange}
                required
              />

              <textarea
                name="description"
                placeholder="Career description"
                value={form.description}
                onChange={handleFormChange}
                required
              />

              <input
                name="skills"
                placeholder="Skills separated by comma"
                value={form.skills}
                onChange={handleFormChange}
                required
              />

              <input
                name="salary"
                placeholder="Salary e.g. ₹4-10 LPA"
                value={form.salary}
                onChange={handleFormChange}
                required
              />

              <textarea
                name="roadmap"
                placeholder="Career roadmap"
                value={form.roadmap}
                onChange={handleFormChange}
                required
              />

              <button type="submit">
                ➕ Add Career
              </button>

            </form>

          </div>

          {/* EXISTING CAREERS */}

          <div className="admin-careers">

            <h2>
              Existing Careers ({careers.length})
            </h2>

            {loading ? (

              <p>Loading...</p>

            ) : careers.length === 0 ? (

              <p>No careers found.</p>

            ) : (

              careers.map((item) => (

                <div
                  className="admin-career-item"
                  key={item._id}
                >

                  <div>

                    <span className="admin-career-icon">
                      {getCareerIcon(item.title)}
                    </span>

                    <div>

                      <h3>
                        {item.title}
                      </h3>

                      <p>
                        {item.description}
                      </p>

                    </div>

                  </div>

                  <button
                    className="delete-button"
                    onClick={() =>
                      deleteCareer(item._id)
                    }
                  >
                    🗑️ Delete
                  </button>

                </div>

              ))

            )}

          </div>

          <button
            className="back-button"
            onClick={() => setPage("home")}
          >
            🏠 Back to Website
          </button>

        </div>

      </div>
    );
  }

  // =====================================================
  // CAREER EXPLORER PAGE
  // =====================================================

  if (page === "careers") {

    return (
      <div className="app">

        <nav className="navbar">

          <h2>
            Career Finder
          </h2>

          <div>

            <a onClick={() => setPage("home")}>
              Home
            </a>

            <a onClick={() => setPage("careers")}>
              Careers
            </a>

            <a onClick={() => setPage("admin")}>
              Admin
            </a>

          </div>

        </nav>

        <section className="career-explorer">

          <div className="explorer-header">

            <div className="explorer-icon">
              🚀
            </div>

            <h1>
              Explore Your Career
            </h1>

            <p>
              Explore different career options,
              discover the skills you need and find
              a career that matches your interests.
            </p>

          </div>

          {/* SEARCH */}

          <div className="search-box">

            <input
              type="text"
              placeholder="🔍 Search career, skill or technology..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
            />

            {searchTerm && (

              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                ✕
              </button>

            )}

          </div>

          {/* QUIZ */}

          <div className="quiz-banner">

            <div>

              <h2>
                Not sure which career is right
                for you? 🤔
              </h2>

              <p>
                Take our short career quiz and
                get a personalized career
                recommendation.
              </p>

            </div>

            <button
              onClick={() => setPage("quiz")}
            >
              🎯 Take Career Quiz
            </button>

          </div>

          {/* HOW IT WORKS */}

          <div className="how-it-works">

            <h2>
              How Career Finder Works
            </h2>

            <div className="steps">

              <div className="step">

                <div className="step-icon">
                  🔍
                </div>

                <h3>
                  1. Explore
                </h3>

                <p>
                  Search and explore different
                  career options.
                </p>

              </div>

              <div className="step">

                <div className="step-icon">
                  📖
                </div>

                <h3>
                  2. Learn
                </h3>

                <p>
                  Check skills, salary and
                  career roadmap.
                </p>

              </div>

              <div className="step">

                <div className="step-icon">
                  🎯
                </div>

                <h3>
                  3. Find Your Career
                </h3>

                <p>
                  Take the quiz and discover
                  your recommended career.
                </p>

              </div>

            </div>

          </div>

          <h2 className="popular-title">
            Popular Career Options
          </h2>

          <p className="popular-subtitle">
            Discover some of the most popular
            technology careers.
          </p>

          {loading ? (

            <p>
              Loading careers...
            </p>

          ) : filteredCareers.length === 0 ? (

            <div className="no-results">

              <div>🔍</div>

              <h3>
                No career found
              </h3>

              <p>
                Try searching for another
                career or skill.
              </p>

            </div>

          ) : (

            <div className="cards">

              {filteredCareers.map((item) => (

                <div
                  className="card"
                  key={item._id}
                >

                  <div className="icon">
                    {getCareerIcon(item.title)}
                  </div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.description}
                  </p>

                  <div className="card-skills">

                    {item.skills
                      .slice(0, 3)
                      .map((skill) => (

                        <span key={skill}>
                          {skill}
                        </span>

                      ))}

                  </div>

                  <button
                    className="card-button"
                    onClick={() =>
                      showCareerDetails(item)
                    }
                  >
                    View Details →
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>

        <footer>

          <p>
            © 2026 Career Finder | All Rights Reserved
          </p>

        </footer>

      </div>
    );
  }

  // =====================================================
  // HOME PAGE
  // =====================================================

  return (
    <div className="app">

      <nav className="navbar">

        <h2>
          Career Finder
        </h2>

        <div>

          <a onClick={() => setPage("home")}>
            Home
          </a>

          <a onClick={() => setPage("careers")}>
            Careers
          </a>

          <a onClick={() => setPage("admin")}>
            Admin
          </a>

        </div>

      </nav>

      <section className="hero">

        <div className="hero-text">

          <h1>
            Find the Career That Fits You
          </h1>

          <p>
            Discover the right career based on
            your interests, skills and personality.
          </p>

          <button
            onClick={() => setPage("careers")}
          >
            Explore Careers →
          </button>

        </div>

        <div className="hero-box">

          <div>🎯</div>

          <h2>
            Your Future Starts Here
          </h2>

          <p>
            Explore different career opportunities.
          </p>

        </div>

      </section>

      <section className="about">

        <h2>
          About Career Finder
        </h2>

        <p>
          Career Finder helps students explore
          careers and understand which career
          may be suitable for them.
        </p>

      </section>

      <footer>

        <p>
          © 2026 Career Finder | All Rights Reserved
        </p>

      </footer>

    </div>
  );
}

export default App;