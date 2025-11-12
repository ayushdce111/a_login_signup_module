
import {ToastContainer} from "react-toastify";
import useLogout from './hook/useLogout.jsx';
import useFetchUserDetails from "../pages/hook/useFetchUserDetails.jsx";


const Home = () => {
  
    const{loggedInUser, handleLogout} = useLogout();
    const {userProfileDetails} = useFetchUserDetails();

  return (
    <>

    <div>{loggedInUser}</div>
    <button onClick={handleLogout}>LOGOUT</button>

    <div>
      <ul>
      {
        userProfileDetails?.map((products,index)=>{
          
           return <li id={index}>{products.name} - {products.price}</li>
          
        })
      }
      </ul>
    </div>


 
 
    <ToastContainer/>
    </>
  )
}

export default Home