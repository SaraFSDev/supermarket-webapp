import './css/homePage.css'

function HomePage(params) {

    return (
        <div className="div1">
            <form className="hoemePage">
                {<article className="artic">we are doing everything<br></br>  fast delivery!!!</article>}
                {<img className="picLogo" src={"/pictures/delivery.jpg"} />}
                {<img className="pic" src={"/pictures/Shopping-Paper-Bag-new.jpg"} />}<br></br>
                {<img className="picg" src={"/pictures/whatsapp.PNG "} />}
                {<img className="picf" src={"/pictures/youtube.PNG "} />}
                {<img className="picf" src={"/pictures/facebook.PNG "} />}
            </form>
        </div>
    )
}
export default HomePage;