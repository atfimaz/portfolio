import { ThemeProvider } from "./context/ThemeContext";
import { SiteContentProvider } from "./context/SiteContentContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <ThemeProvider>
      <SiteContentProvider>
        <AppRoutes />
      </SiteContentProvider>
    </ThemeProvider>
  );
}

export default App;
