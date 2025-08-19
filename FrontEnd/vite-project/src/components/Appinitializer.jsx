import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setUser, clearUser } from "../features/user/userSlice";




export default function AppInitializer() {
  const dispatch = useDispatch();

  useEffect(() => {
    axios.get("http://localhost:8080/api/v1/user/me", { withCredentials: true })
      .then(res => dispatch(setUser(res.data)))
      .catch(() => dispatch(clearUser()))
      .finally(() => {
        dispatch({ type: "user/setLoading", payload: false });
      });
  }, [dispatch]);

  return null;
}

