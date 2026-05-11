import react from '../assets/react.svg'
import Button from 'react-bootstrap/Button';
export default function Home () {
    return(

        <>
        <div className="container" style={{backgroundColor:"whitesmoke"}}>
            <h1 style={{padding:"40px"}}>Aclibon Jr </h1>

            <br />
            <br />
            <br />
            <img src={react} alt="Myself"  style={{width:"300px"}}/>


            <br />
            <br />
            <br />
            <Button variant="primary">Explore Me</Button>


        </div>
        
        
        
        
        </>
    );
}