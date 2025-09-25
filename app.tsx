import React, { useState } from "react";
import { motion } from "framer-motion";



type Role = "admin" | "customer" | null;

type Car = {
  id: string;
  make: string;
  model: string;
  pricePerDay: number;
  image: string;
};

export default function App() {
  const [userRole, setUserRole] = useState<Role>(null);
  const [userName, setUserName] = useState("");
  const [cars, setCars] = useState<Car[]>([
    {
      id: "1",
      make: "Ferrari",
      model: "F8 Spyder",
      pricePerDay: 2500,
      image:
        "https://tse4.mm.bing.net/th/id/OIP.rHj30GrCaRlZnk3-mOlkIgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: "2",
      make: "BMW",
      model: "M5 CS",
      pricePerDay: 1500,
      image: "https://visor.ph/wp-content/uploads/2021/01/M5CS-MAIN2.jpg",
    },
    {
      id: "3",
      make: "Mercedes Benz",
      model: "G-Wagon",
      pricePerDay: 5000,
      image:
        "https://static1.topspeedimages.com/wordpress/wp-content/uploads/2023/01/mercedes-g-wagen.jpg",
    },
  ]);

  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [days, setDays] = useState<number>(1);
  const [showModal, setShowModal] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    car: Car;
    days: number;
    total: number;
  } | null>(null);

  function handleLogin(role: Role) {
    if (!userName.trim()) {
      alert("Please enter a name before logging in.");
      return;
    }
    setUserRole(role);
  }

  function addCar(
    make: string,
    model: string,
    pricePerDay: number,
    image?: string
  ) {
    const newCar: Car = {
      id: String(Date.now()),
      make,
      model,
      pricePerDay,
      image:
        image ||
        "https://images.unsplash.com/photo-1511918984145-48de785d4c4f?auto=format&fit=crop&w=800&q=60",
    };
    setCars((c) => [newCar, ...c]);
  }

  function openBooking(car: Car) {
    setSelectedCar(car);
    setDays(1);
    setShowModal(true);
  }

  function confirmBooking() {
    if (!selectedCar) return;
    const total = selectedCar.pricePerDay * days;
    setConfirmedBooking({ car: selectedCar, days, total });
    setShowModal(false);
    setUserRole("customer");
  }

  function resetBooking() {
    setSelectedCar(null);
    setDays(1);
    setShowModal(false);
  }

  function logout() {
    setUserRole(null);
    setUserName("");
    setSelectedCar(null);
    setConfirmedBooking(null);
  }

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #000000, #4B0082, #8A2BE2)",
        display: "flex",
        justifyContent: "center",
        padding: 10,
        color: "#fff",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          backgroundColor: "rgba(255,255,255,0.95)",
          color: "#000",
          borderRadius: 15,
          boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          maxHeight: "95vh",
        }}
      >
        {/* Header */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 15,
            background: "linear-gradient(to right, #000000, #4B0082, #8A2BE2)",
            color: "#fff",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                background: "linear-gradient(to top right, #8A2BE2, #000000)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 24,
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              🚗
            </motion.div>
            <div>
              <h1 style={{ fontSize: 20, margin: 0 }}>CarBook</h1>
              <p style={{ fontSize: 12, color: "#ddd", margin: 0 }}>
                Rent a car in a few clicks
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {userRole ? (
              <>
                <div style={{ fontSize: 14 }}>
                  Welcome, <b>{userName}</b>
                </div>
                <button
                  onClick={logout}
                  style={{
                    fontSize: 14,
                    padding: "4px 10px",
                    borderRadius: 5,
                    border: "1px solid #bbb",
                    backgroundColor: "rgba(0,0,0,0.6)",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <div style={{ fontSize: 14 }}>Not logged in</div>
            )}
          </div>
        </header>

        {/* Main Scrollable Area */}
        <main
          style={{
            overflowY: "auto",
            padding: 20,
            flex: 1,
          }}
        >
          {!userRole && (
            <LoginScreen
              userName={userName}
              setUserName={setUserName}
              handleLogin={handleLogin}
            />
          )}

          {userRole === "admin" && (
            <AdminPanelInline addCar={addCar} cars={cars} />
          )}
          {userRole === "customer" && !confirmedBooking && (
            <CustomerPanelInline cars={cars} openBooking={openBooking} />
          )}

          {showModal && selectedCar && (
            <BookingModalInline
              car={selectedCar}
              days={days}
              setDays={setDays}
              onClose={resetBooking}
              onConfirm={confirmBooking}
            />
          )}

          {confirmedBooking && (
            <ConfirmationScreenInline
              booking={confirmedBooking}
              onDone={() => setConfirmedBooking(null)}
            />
          )}
        </main>
      </div>
    </div>
  );
}

// ---------------- Login Screen ----------------
function LoginScreen({ userName, setUserName, handleLogin }: any) {
  return (
    <div
      style={{ display: "flex", flexDirection: "row", gap: 20, flexWrap: "wrap" }}
    >
      <div style={{ flex: 1, minWidth: 250 }}>
        <h2 style={{ fontSize: 24 }}>Sign in</h2>
        <p>Sign in as admin or customer to continue.</p>
        <input
          placeholder="Enter your name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          style={{
            width: "100%",
            padding: 8,
            margin: "10px 0",
            borderRadius: 5,
            border: "1px solid #aaa",
            fontSize: 14,
          }}
        />
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => handleLogin("admin")}
            style={{
              padding: "8px 12px",
              backgroundColor: "#8A2BE2",
              color: "#fff",
              border: "none",
              borderRadius: 5,
              cursor: "pointer",
            }}
          >
            Login as Admin
          </button>
          <button
            onClick={() => handleLogin("customer")}
            style={{
              padding: "8px 12px",
              border: "1px solid #aaa",
              backgroundColor: "#fff",
              borderRadius: 5,
              cursor: "pointer",
            }}
          >
            Login as Customer
          </button>
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 250 }}>
        <img
          src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=60"
          alt="cars"
          style={{
            width: "100%",
            height: 200,
            objectFit: "cover",
            borderRadius: 10,
          }}
        />
      </div>
    </div>
  );
}

// ---------------- Admin Panel ----------------
function AdminPanelInline({
  addCar,
  cars,
}: {
  addCar: Function;
  cars: Car[];
}) {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState<string>("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  function handleAdd(e?: React.FormEvent) {
    e?.preventDefault();
    const p = Number(price);
    if (!make || !model || !p || p <= 0) {
      alert("Please enter valid make, model and price.");
      return;
    }

    // If an image file is selected, create a temporary URL
    const imageURL = imageFile ? URL.createObjectURL(imageFile) : undefined;

    addCar(make, model, p, imageURL);

    // Clear fields
    setMake("");
    setModel("");
    setPrice("");
    setImageFile(null);
    setPreview("");
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  }

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      <form
        onSubmit={handleAdd}
        style={{
          flex: 1,
          minWidth: 300,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>Add a car to the fleet</h2>

        <label>Make</label>
        <input
          value={make}
          onChange={(e) => setMake(e.target.value)}
          style={{ padding: 8 }}
        />

        <label>Model</label>
        <input
          value={model}
          onChange={(e) => setModel(e.target.value)}
          style={{ padding: 8 }}
        />

        <label>Price per day (Rands)</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ padding: 8 }}
        />

        <label>Car Image (optional)</label>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{ width: 150, height: 100, objectFit: "cover" }}
          />
        )}

        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="submit"
            style={{
              padding: "8px 12px",
              backgroundColor: "#6b21a8",
              color: "white",
              border: "none",
              borderRadius: 6,
            }}
          >
            Add Car
          </button>
          <button
            type="button"
            onClick={() => {
              setMake("");
              setModel("");
              setPrice("");
              setImageFile(null);
              setPreview("");
            }}
            style={{ padding: "8px 12px" }}
          >
            Clear
          </button>
        </div>
      </form>

      <div style={{ flex: 1, minWidth: 300 }}>
        <h3 style={{ fontSize: 18, fontWeight: 600 }}>Available Cars</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {cars.map((c: any) => (
            <div
              key={c.id}
              style={{
                display: "flex",
                gap: 10,
                border: "1px solid #6b21a8",
                padding: 10,
                borderRadius: 6,
              }}
            >
              <img
                src={c.image}
                alt={`${c.make} ${c.model}`}
                style={{ width: 80, height: 50, objectFit: "cover" }}
              />
              <div>
                <div style={{ fontWeight: 600 }}>
                  {c.make} {c.model}
                </div>
                <div>R{c.pricePerDay}/day</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------- Customer Panel ----------------
function CustomerPanelInline({ cars, openBooking }: any) {
  const [query, setQuery] = useState("");
  const filtered = cars.filter(
    (c: Car) =>
      `${c.make} ${c.model}`.toLowerCase().includes(query.toLowerCase()) ||
      String(c.pricePerDay).includes(query)
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <h3>Search & Book</h3>
        <input
          placeholder="Search by make/model/price"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: 6,
            borderRadius: 5,
            border: "1px solid #aaa",
            flex: 1,
            minWidth: 150,
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 15,
        }}
      >
        {filtered.map((c: Car) => (
          <div
            key={c.id}
            style={{ border: "1px solid #aaa", borderRadius: 8, padding: 8 }}
          >
            <img
              src={c.image}
              alt="car"
              style={{
                width: "100%",
                height: 120,
                objectFit: "cover",
                borderRadius: 5,
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 5,
              }}
            >
              <div>
                <div>
                  {c.make} {c.model}
                </div>
                <div style={{ fontSize: 12 }}>R{c.pricePerDay}/day</div>
              </div>
              <button
                onClick={() => openBooking(c)}
                style={{
                  padding: "4px 8px",
                  backgroundColor: "#8A2BE2",
                  color: "#fff",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                }}
              >
                Rent
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------- Booking Modal ----------------
function BookingModalInline({ car, days, setDays, onClose, onConfirm }: any) {
  const total = car.pricePerDay * days;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 50,
      }}
    >
      <div
        style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.6)" }}
        onClick={onClose}
      />
      <div
        style={{
          position: "relative",
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 10,
          width: "90%",
          maxWidth: 400,
          zIndex: 10,
        }}
      >
        <h3>Confirm Booking</h3>
        <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
          <img
            src={car.image}
            alt="car"
            style={{
              width: 80,
              height: 50,
              objectFit: "cover",
              borderRadius: 5,
            }}
          />
          <div>
            <div>
              {car.make} {car.model}
            </div>
            <div style={{ fontSize: 12 }}>R{car.pricePerDay}/day</div>
          </div>
        </div>
        <label>Number of days</label>
        <input
          type="number"
          min={1}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          style={{
            width: "100%",
            padding: 6,
            margin: "5px 0",
            borderRadius: 5,
            border: "1px solid #aaa",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "bold",
            marginBottom: 10,
          }}
        >
          <div>Total</div>
          <div>R{total.toFixed(2)}</div>
        </div>
        <button
          onClick={onConfirm}
          style={{
            width: "100%",
            padding: 10,
            backgroundColor: "#6b21a8",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

// ---------------- Confirmation Screen ----------------
function ConfirmationScreenInline({ booking, onDone }: any) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 15,
        padding: 20,
        borderRadius: 10,
        backgroundColor: "rgba(255,255,255,0.95)",
        maxWidth: 400,
        margin: "0 auto",
        marginTop: 50,
      }}
    >
      <h3 style={{ margin: 0 }}>Booking Confirmed!</h3>
      <div style={{ textAlign: "center", fontSize: 14 }}>
        Thank you for your booking. Here are the details:
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: 10,
            borderRadius: 8,
            backgroundColor: "#f0f0f0",
          }}
        >
          <div>Car</div>
          <div>
            {booking.car.make} {booking.car.model}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: 10,
            borderRadius: 8,
            backgroundColor: "#f0f0f0",
          }}
        >
          <div>Days</div>
          <div>{booking.days}</div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: 10,
            borderRadius: 8,
            backgroundColor: "#f0f0f0",
          }}
        >
          <div>Total Price</div>
          <div>R{booking.total.toFixed(2)}</div>
        </div>
      </div>
      <button
        onClick={onDone}
        style={{
          padding: 10,
          backgroundColor: "#6b21a8",
          color: "white",
          border: "none",
          borderRadius: 5,
          cursor: "pointer",
          width: "100%",
        }}
      >
        Done
      </button>
    </div>
  );
}
