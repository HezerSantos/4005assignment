import { Link } from "react-router-dom"
import Header from "../components/Header"

const Home = () => {
    return(
        <>
        <Header />
        <div className="banner">
            <div>
                <h1>Travel Photos</h1>
                <h3>Upload and Share</h3>
                <p>
                    <Link to={"/browse"}>
                        Browse
                    </Link>
                    <Link to={"/about"}>
                        About
                    </Link>
                </p>
            </div>
        </div>
        </>
    )
}

export default Home