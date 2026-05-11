import { Link } from "react-router-dom";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';






export default function Navigational(){
    


    return(
        <>
            <Navbar bg="dark" data-bs-theme="dark">
                <Container>
                <Navbar.Brand href="#home">Portfolio</Navbar.Brand>
                <Nav className="me-auto" style={{gap:"35px"}}>
                    <Link to='/Home'>Home</Link>
                    <Link to='/About'>About</Link>
                    <Link to='/Contact'>Contact</Link>
                    <Link to='/Projects'>Projects</Link>
                </Nav>

                </Container>
                
            </Navbar>
        
        </>
    );
}