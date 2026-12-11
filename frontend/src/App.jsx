import { useEffect, useState } from "react";
import api from "./api";

export default function App() {
  const [page, setPage] = useState("search");
  const [flights, setFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [login, setLogin] = useState({ username: "", password: "" });
  const [register, setRegister] = useState({ username: "", email: "", password: "" });

  const loadFlights = async () => {
    try {
      const response = await api.get("flights/", { params: { source, destination, date } });
      setFlights(response.data);
      setMessage("");
    } catch {
      setMessage("Could not load flights. Is the Django server running?");
    }
  };

  const loadBookings = async () => {
    try {
      const response = await api.get("bookings/");
      setBookings(response.data);
      setMessage("");
    } catch {
      setMessage("Please log in to view your bookings.");
    }
  };

  useEffect(() => { loadFlights(); }, []);

  const doLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("auth/login/", login);
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      setMessage("Login successful.");
      setPage("search");
    } catch (err) {
      setMessage(err.response?.data?.detail || "Login failed. Your account may be pending admin approval.");
    }
  };

  const doRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("auth/register/", register);
      setMessage("Registration successful. Ask the admin to approve your account before login.");
      setPage("login");
    } catch (err) {
      setMessage(JSON.stringify(err.response?.data || "Registration failed."));
    }
  };

  const bookFlight = async (flightId) => {
    try {
      const res = await api.post("bookings/", { flight: flightId });
      setMessage(`Booking created! Reference: ${res.data.booking_reference}`);
      loadFlights();
    } catch (err) {
      setMessage(err.response?.data?.detail || JSON.stringify(err.response?.data || "Booking failed. Please log in."));
    }
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setMessage("Logged out.");
    setPage("search");
  };

  return (
    <div className="app">
      <header>
        <div className="brand">✈ SkyBook</div>
        <nav>
          <button onClick={() => { setPage("search"); loadFlights(); }}>Flights</button>
          <button onClick={() => { setPage("trips"); loadBookings(); }}>My Bookings</button>
          {!localStorage.getItem("access") ? <>
            <button onClick={() => setPage("login")}>Login</button>
            <button className="primary" onClick={() => setPage("register")}>Register</button>
          </> : <button onClick={logout}>Logout</button>}
        </nav>
      </header>



      <main>
        <section className="hero">
          <p className="eyebrow">FLIGHT BOOKING</p>
          <h1>Where would you like to fly?</h1>
          <p>Search flights, book your seat and manage your trips.</p>
        </section>

        {message && <div className="message">{message}</div>}

        {page === "search" && <>
          <section className="search panel">
            <input placeholder="From (e.g. DEL)" value={source} onChange={e => setSource(e.target.value)} />
            <input placeholder="To (e.g. COK)" value={destination} onChange={e => setDestination(e.target.value)} />
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
            <button className="primary" onClick={loadFlights}>Search flights</button>
          </section>
          <h2>Available flights</h2>
          <div className="flight-list">
            {flights.map(f => <article className="flight panel" key={f.id}>
              <div>
                <span className="flight-no">{f.flight_number}</span>
                <h3>{f.airline}</h3>
                <p>{f.source} <b>→</b> {f.destination}</p>
                <small>{new Date(f.departure_time).toLocaleString()}</small>
              </div>
              <div className="price">
                <strong>₹{f.price}</strong>
                <small>{f.available_seats} seats left</small>
                <button className="primary" disabled={!f.available_seats || f.status === "CANCELLED"} onClick={() => bookFlight(f.id)}>Book seat</button>
              </div>
            </article>)}
            {!flights.length && <p>No flights found. Add flights from Django Admin.</p>}
          </div>
        </>}

        {page === "login" && <form className="panel form" onSubmit={doLogin}>
          <h2>Login</h2>
          <input placeholder="Username" required value={login.username} onChange={e => setLogin({...login, username:e.target.value})} />
          <input type="password" placeholder="Password" required value={login.password} onChange={e => setLogin({...login, password:e.target.value})} />
          <button className="primary">Login</button>
        </form>}

        {page === "register" && <form className="panel form" onSubmit={doRegister}>
          <h2>Create account</h2>
          <input placeholder="Username" required value={register.username} onChange={e => setRegister({...register, username:e.target.value})} />
          <input type="email" placeholder="Email" required value={register.email} onChange={e => setRegister({...register, email:e.target.value})} />
          <input type="password" minLength="8" placeholder="Password (minimum 8 characters)" required value={register.password} onChange={e => setRegister({...register, password:e.target.value})} />
          <button className="primary">Register</button>
        </form>}

        {page === "trips" && <>
          <h2>My Bookings</h2>
          {bookings.map(b => <article className="panel trip" key={b.id}>
            <div><b>{b.airline} · {b.flight_number}</b><p>{b.source} → {b.destination}</p></div>
            <div><small>Booking reference</small><b>{b.booking_reference}</b><small>{b.payment_status}</small></div>
          </article>)}
          {!bookings.length && <p>No bookings to show. Log in and book a flight first.</p>}
        </>}
      </main>
      <footer> Flight Booking </footer>
    </div>
  );
}
