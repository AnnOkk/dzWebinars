import './App.css'
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Middle from "./components/Middle.jsx";


function App() {

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <Middle />
            <Footer />
        </div>
    )
}

export default App
