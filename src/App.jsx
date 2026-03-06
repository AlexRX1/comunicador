import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import HomePage from "./pages/HomePage";
import AnimalsPage from "./pages/AnimalsPage";
import ObjectsPage from "./pages/ObjectsPage";
import ReadyPhrasesPage from "./pages/ReadyPhrasesPage";
import BuilderPage from "./pages/BuilderPage";
import CustomHousePage from "./pages/CustomHousePage";
import MenuPage from "./pages/MenuPage";
function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Home agora é "/" */}
          <Route path="/" element={<HomePage />} />
          <Route path="/animais" element={<AnimalsPage />} />
          <Route path="/objetos" element={<ObjectsPage />} />
          <Route path="/frases" element={<ReadyPhrasesPage />} />
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/casa" element={<CustomHousePage />} />
          <Route path="/menu" element={<MenuPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;