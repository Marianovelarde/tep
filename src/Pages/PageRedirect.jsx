import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PageRedirect = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/login");
  });

  return <div>PageRedirect</div>;
};

export default PageRedirect;
