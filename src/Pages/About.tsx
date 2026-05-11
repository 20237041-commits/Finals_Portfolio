import hero from '../assets/hero.png'

export default function About(){
    return(
        <>
        <div className="container" style={{backgroundColor:"skyblue"}} >
        <h1>This is About Section</h1>
        <div className="face" style={{padding:"10px", lineHeight:"5px", margin:"30px", width:"250px"}}>
            <img src={hero} alt="meh"  style={{width:"200px",border:"solid black"}}/>
            
        </div>
        <p style={{lineHeight:"30px"}}>A student in University of Baguio pursuing BSIT as its course </p>
        <p style={{lineHeight:"30px"}}>Graduated at the University of Baguio </p>

        </div>

        

        
        
        
        </>
    );
}