import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Committees from "./pages/Committees/Committees";
import CallForPapers from "./pages/CallForPapers/CallForPapers";
import ImportantDates from "./pages/ImportantDates/ImportantDates";
import AuthorGuidelines from "./pages/AuthorGuidelines/AuthorGuidelines";
import Registration from "./pages/Registration/Registration";
import Proceedings from "./pages/Proceedings/Proceedings";
import Sponsors from "./pages/Sponsors/Sponsors";
import Contact from "./pages/Contact/Contact";
import NotFound from "./pages/NotFound/NotFound";
import "./styles/global.css";

/** Mount inside your existing <BrowserRouter>:  <AppRoutes /> */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="committees" element={<Committees />} />
        <Route path="call-for-papers" element={<CallForPapers />} />
        <Route path="important-dates" element={<ImportantDates />} />
        <Route path="author-guidelines" element={<AuthorGuidelines />} />
        <Route path="registration" element={<Registration />} />
        <Route path="proceedings" element={<Proceedings />} />
        <Route path="sponsors" element={<Sponsors />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
