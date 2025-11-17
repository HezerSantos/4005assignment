import  { Link, useLocation } from "react-router-dom"
const Header = ({setIsHidden, isHidden}) => {
    const location = useLocation()
    return(
        <>
            <header className="header">
                <div className="header-titles">
                    <h1>Travel Image App</h1>
                    <p>Using create-react-app</p>
                </div>
                <nav>
                    <Link to={"/"}>
                        Home
                    </Link>
                    {location.pathname !== "/browse" && (
                        <Link to={"/browse"}>
                            Browse
                        </Link>
                    )}
                    {location.pathname !== "/about" && (
                        <Link to={"/about"}>
                            About
                        </Link>
                    )}
                    
                    {location.pathname == "/browse" && (
                        <>
                            <button>Upload</button>
                            <button>Download</button>
                            <button onClick={() => setIsHidden(prev => !prev)}>
                                {isHidden? "Show Favorites" : "Hide Favorites"}
                            </button>
                        </>
                    )}

                </nav>
            </header>
        </>
    )
}

export default Header