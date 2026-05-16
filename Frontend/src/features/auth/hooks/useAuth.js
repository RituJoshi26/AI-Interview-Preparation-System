import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(AuthContext);

  const { user, setUser, loading, setLoading } = context;

  // LOGIN
  const handleLogin = async ({ email, password }) => {
    setLoading(true);

    try {
      const data = await login({ email, password });

      setUser(data.user);

      // IMPORTANT
      return data;
    } catch (err) {
      // CLEAR OLD USER
      setUser(null);

      // IMPORTANT
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // REGISTER
  const handleRegister = async ({ username, email, password }) => {
    setLoading(true);

    try {
      const data = await register({
        username,
        email,
        password,
      });

      setUser(data.user);

      return data;
    } catch (err) {
      setUser(null);

      throw err;
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    setLoading(true);

    try {
      await logout();

      // CLEAR USER
      setUser(null);
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // GET CURRENT USER
  useEffect(() => {
    const getAndSetUser = async () => {
      try {
        const data = await getMe();

        setUser(data.user);
      } catch (err) {
        // TOKEN INVALID / NOT LOGGED IN
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getAndSetUser();
  }, []);

  return {
    user,
    loading,
    handleRegister,
    handleLogin,
    handleLogout,
  };
};
