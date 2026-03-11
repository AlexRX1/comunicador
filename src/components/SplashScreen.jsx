import logo from "../assets/logo512.png";

export default function SplashScreen() {
  return (
    <div className="splash-screen">

      <div className="splash-content">
        <img src={logo} alt="Explora+" className="splash-logo" />
      </div>

    </div>
  );
}