import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>로그인 페이지</h1>
      <input type="text" placeholder="아이디 입력" /> <br /><br />
      <input type="password" placeholder="비밀번호 입력" /> <br /><br />
      <button onClick={handleLogin}>로그인</button>
    </div>
  );
}

export default Login;