import mahi from './../Assests/mahi.jpeg';
function Card(){
    return(<>
    <section className="container-fluid  mt-3">
        <div className="row">
            <div className="col-3">
                <div className="card">
                    <div className="card-header">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtncTBXZFsIwSW9oPIL9rRCOncP1az4eIQvA&s"
                    alt="" className='img-fluid'/>
                         </div>
                    <div className="card-body text-center">
                        <h2>Rebal 👑</h2>
                    </div>
                </div>
            </div>
                        <div className="col-3">
                <div className="card">
                    <div className="card-header">
                        <img src={require("./../Assests/nani.jpeg")} alt="" className='img-fluid'/>
                         </div>
                    <div className="card-body text-center">
                        <h2>Nani ❤️</h2>
                    </div>
                </div>
            </div>
                     <div className="col-3">
                <div className="card">
                    <div className="card-header">
                        <img src="SS.jpeg" alt="" className='img-fluid'/>
                         </div>
                    <div className="card-body text-center">
                        <h2>Shreyas 💕</h2>
                    </div>
                </div>
            </div>
                     <div className="col-3">
                <div className="card">
                    <div className="card-header">
                        <img src={mahi} alt="" className='img-fluid'/>
                         </div>
                    <div className="card-body text-center">
                        <h2>Mahi 🦁</h2>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>);
}
export default Card;