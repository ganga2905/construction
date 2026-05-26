import Home from "./components/Home"
import About from "./components/About";
import Services from "./components/Services";
import ProjectsShowcase from "./components/ProjectsShowcase";
import Testimonials from "./components/Testimonials";
import ContactFooter from "./components/ContactFooter";


function App() {
  return (
    <>
      <section id="home"><Home /></section>
      <section id="about"><About /></section>
      <section id="services"><Services /></section>
      <section id="projects"><ProjectsShowcase /></section>
      <section id="insights"><Testimonials /></section>
      <section id="contact"><ContactFooter /></section>
    

    </>
  );
}


export default App;