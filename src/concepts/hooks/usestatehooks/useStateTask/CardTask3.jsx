import { MdDelete } from "react-icons/md"

const CardTask3=({userData,deleteUser})=>{
    const {login,id,avatar_url}=userData
    return(
        <div className="card">
            <div className="profile">
                <img src={avatar_url} alt="" />
            </div>
            <div className="text">
                <h2>{id}</h2>
                <h3>{login}</h3>
            </div>
            <MdDelete size={40} fill="red" onClick={()=>deleteUser(id)}/>
        </div>
    )
}
export default CardTask3