import {useState} from 'react';

export default function PasswordToggle() {
    const[visible, setVisible]= useState(false);
    const [password, setPassword] = useState("");

    function toggleVisible(){
        setVisible(prev => !prev);
    }
    function resetPassword(){
        setPassword("");
        setVisible(false);
    }
  return (
    <div>
      <input type={visible ? "text" :"password" } placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
      <button onClick={toggleVisible}>{visible ? "Hide":"Show"}</button>
      <button onClick={resetPassword}>Reset</button>
    </div>
  )
}

