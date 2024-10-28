import jwtDecode from 'jwt-decode';

const tokenMiddleware = (store) => (next) => (action) => {
    // Ejecuta la acción para que pase al siguiente middleware
    const result = next(action);

    if (action.type === 'user/loginSuccess') {
        localStorage.getItem('token');
    }
    else if (action.type === 'user/logout') {
        localStorage.removeItem('token');
    }

    return result;
};

export default tokenMiddleware;
