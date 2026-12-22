import { Outlet } from "react-router-dom";

// Owner: Emran (E1). Nav and shared layout go here.
export default function AppLayout() {
  return (
    <div>
      <nav>JobQuote</nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
