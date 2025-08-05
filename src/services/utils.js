import { useNavigate } from "react-router-dom";

const navigate = useNavigate();
const gotoBack = ()=> {
    navigate(-1);
}

export { gotoBack }