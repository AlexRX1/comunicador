import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import HomePage from "./pages/HomePage";
import AnimalsPage from "./pages/AnimalsPage";
import ObjectsPage from "./pages/ObjectsPage";
import ReadyPhrasesPage from "./pages/ReadyPhrasesPage";
import BuilderPage from "./pages/BuilderPage";
import CustomHousePage from "./pages/CustomHousePage";
import MenuPage from "./pages/MenuPage";
import FoodsPage from "./pages/FoodsPage";
import { useState, useEffect } from "react";
import SplashScreen from "./components/SplashScreen";
import JobsPage from "./pages/JobsPage";


function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {
      setLoading(false);
    }, 3000);

  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/animais" element={<AnimalsPage />} />
          <Route path="/objetos" element={<ObjectsPage />} />
          <Route path="/frases" element={<ReadyPhrasesPage />} />
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/casa" element={<CustomHousePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/alimentos" element={<FoodsPage />} />
          <Route path="/profissoes" element={<JobsPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;