import strawberrypic from './assets/Strawberry.jpeg'
function Card()
{
    return(

        <div className="card">
            <img className='cardimage' src={strawberrypic} alt="" />
            <h2 className='heading'>Strawberry</h2>
            <p>Strawberry is red , and yum...</p>

        </div>
    )
}

export default Card 