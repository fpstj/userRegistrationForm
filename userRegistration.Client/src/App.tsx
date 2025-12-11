import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ApplicationContext } from "./context/ApplicationContext";
import { UserApi } from "./services/web-api/user-api";
import { UserRestApi } from "./services/web-api/rest/user-rest-api";
import Layout from "./components/Layout";
import Home from "./components/Home";
import UserRegistration from "./components/UserRegistration";

const userApi = new UserApi<UserRestApi>(
  new UserRestApi(import.meta.env.VITE_API_URL ?? "http://localhost:5000")
);

function App() {
  return (
    <BrowserRouter>
      <ApplicationContext.Provider value={{ userApi }}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<UserRegistration />} />
          </Route>
        </Routes>
      </ApplicationContext.Provider>
    </BrowserRouter>
  );
}

export default App;
