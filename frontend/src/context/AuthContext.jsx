import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getProfile } from "../services/authService";
import {
  addBookmark,
  getProgress,
  removeBookmark,
  toggleProgress,
} from "../services/userService";

const AuthContext = createContext();

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [bookmarkIds, setBookmarkIds] = useState([]);
  const [solvedIds, setSolvedIds] = useState([]);

  const logout = useCallback(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
    setBookmarkIds([]);
    setSolvedIds([]);
  }, []);

  useEffect(() => {
    if (!token) return undefined;
    let active = true;

    Promise.all([getProfile(), getProgress()])
      .then(([profileData, progressData]) => {
        if (!active) return;
        if (profileData?.user) {
          setUser(profileData.user);
          localStorage.setItem("user", JSON.stringify(profileData.user));
        }
        if (progressData?.progress) {
          setBookmarkIds(progressData.progress.bookmarkIds || []);
          setSolvedIds(progressData.progress.solvedQuestionIds || []);
        }
      })
      .catch(() => {
        // Handled by axios 401 interceptor if token expired
      });

    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    const handleExpired = () => logout();
    window.addEventListener("auth:expired", handleExpired);
    return () => window.removeEventListener("auth:expired", handleExpired);
  }, [logout]);

  const login = useCallback((userData, userToken) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", userToken);
    setUser(userData);
    setToken(userToken);
    setBookmarkIds((userData?.bookmarks || []).map(String));
    setSolvedIds((userData?.solvedQuestions || []).map(String));
  }, []);

  const updateUser = useCallback((userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }, []);

  const toggleBookmark = async (questionId) => {
    const idStr = String(questionId);
    const isBookmarked = bookmarkIds.includes(idStr);
    const data = isBookmarked
      ? await removeBookmark(idStr)
      : await addBookmark(idStr);
    const nextBookmarks = (data.bookmarks || []).map(String);
    setBookmarkIds(nextBookmarks);
    return !isBookmarked;
  };

  const toggleSolved = async (questionId) => {
    const idStr = String(questionId);
    const data = await toggleProgress(idStr);
    const nextSolved = (data.solvedQuestions || []).map(String);
    setSolvedIds(nextSolved);
    return Boolean(data.solved);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        bookmarkIds,
        solvedIds,
        login,
        logout,
        updateUser,
        toggleBookmark,
        toggleSolved,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
