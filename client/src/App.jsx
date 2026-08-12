import AppRoutes from "./routes/AppRoutes";
import ScrollToTop from "./components/common/ScrollToTop";
import { ThemeProvider } from "./components/Home/ThemeContext";
function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;
  