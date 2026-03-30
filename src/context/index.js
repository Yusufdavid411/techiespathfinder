/**
 * Context Directory
 * 
 * This folder contains React Context for state management.
 * Use Context for global state that many components need.
 * 
 * Typical contexts:
 * - UserContext.js - User authentication and profile
 * - ThemeContext.js - Theme (dark/light mode)
 * - AssessmentContext.js - Quiz/assessment state
 * 
 * File Structure:
 * Each context file should export:
 * - Context object
 * - Provider component
 * - Custom hook for using the context
 * 
 * Example:
 * export const UserContext = createContext();
 * export const UserProvider = ({ children }) => { ... };
 * export const useUser = () => useContext(UserContext);
 */

export const contextInfo = 'Context directory initialized';
