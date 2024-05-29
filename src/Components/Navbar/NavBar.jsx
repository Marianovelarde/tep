
import "./NavBar.css";
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
export default function DenseAppBar() {
  return (
    <div className="navbar">
      <div className="left-section">
        <h1 className="hello-teacher">Hello Teacher !</h1>
        <div className="search-box">
          <input  className="input-style" type="text" placeholder="Buscar" />
          
        </div>
        <div className="academia">
          <h2>Académico</h2>
        </div>
      </div>
      <div className="right-section">
        <div className="icons">
          <div style={{ marginRight: '10px' }}>
          < ChatBubbleOutlineOutlinedIcon style={{color:"white"}}/>
          </div>
          <div style={{ marginRight: '10px' }}>
          <NotificationsOutlinedIcon style={{color:"white"}}/>
          </div>
        <div >
        <img src="/imgdeprueba.png" alt="peril-pequeño"  style={{width:"52.45px" , height:"52.45px", borderRadius: '50%' }}/> 
        </div>
         
        </div>
      </div>
    </div>
  );
}
