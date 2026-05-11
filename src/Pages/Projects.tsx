import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import hero from '../assets/hero.png'
import react from '../assets/react.svg'
import vite from '../assets/vite.svg'



export default function Projects(){
    return(
        <>
        <div className='container'>

        <Card style={{ width: '18rem' }}>
            
            <img src={hero} alt="Portfolio" />
            <Card.Body>
                <Card.Title>Portfolio</Card.Title>
                <Card.Text>
                A proffesional portfolio web Application for portfolios.
                </Card.Text>
                <Button variant="primary">Go somewhere</Button>
            </Card.Body>
        </Card>

        <Card style={{ width: '18rem' }}>
            <img src={react} alt="Portfolio" />
            <Card.Body>
                <Card.Title>Enrollment System</Card.Title>
                <Card.Text>
                A simple Web Application that handles Enrolles can be used by Schools.
                </Card.Text>
                <Button variant="primary">Visit</Button>
            </Card.Body>
        </Card>

        <Card style={{ width: '18rem' }}>
            <img src={vite} alt="Portfolio" />
            <Card.Body>
                <Card.Title>Workout Tracker</Card.Title>
                <Card.Text>
                A web Application that tracks the users Workout sessions and their doings.
                </Card.Text>
                <Button variant="primary">Go somewhere</Button>
            </Card.Body>
        </Card>

        </div>
        
        
        
        
        </>
    );
}