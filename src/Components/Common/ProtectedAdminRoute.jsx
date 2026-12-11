
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedAdminRoute = ({ children }) => {
    const location = useLocation();

    const { isAuthenticated, token } = useSelector(
        (state) => state.admin
    );

    const savedToken = localStorage.getItem("adminToken");

    const authenticated =
        Boolean(token || savedToken) && isAuthenticated;

    if (!authenticated) {
        return (
            <Navigate
                to="/admin/login"
                replace
                state={{ from: location }}
            />
        );
    }

    return children;
};

export default ProtectedAdminRoute;
