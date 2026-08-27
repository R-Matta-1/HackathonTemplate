import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { TopBar } from "./components/TopBar";
import { Home } from "./pages/Home";
import { Account } from "./pages/Account";
import { Login } from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <TopBar />
        <div
          id="root"
          className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account/:userID" element={<Account />} />
            <Route path="/account" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
