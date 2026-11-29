import "./style/navbar.css"
function Navbar() {
    return (
        <div className="mainNav">
            <h1>Image Gallery</h1>
            <div className="navsub">
                <p><a href="footer">Home</a></p>
                <p><a href=" home">Gallery</a></p>
                <p><a href=" home">Contact</a></p>
            </div>
            <div className="menubar">
                <i className="fa-solid fa-bars"></i>
            </div>

        </div>

    )
}
export default Navbar