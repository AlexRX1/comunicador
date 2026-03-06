import BottomNav from "./BottomNav";

export default function Layout({ children }) {
  return (
    <div className="app-container">
      <div className="page-content">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}