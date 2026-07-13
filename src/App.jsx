import { Routes, Route, Navigate } from 'react-router-dom'
import CreateUser from './create_user.jsx'
import UserList from './user_list.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/create_user" replace />} />
      <Route path="/create_user" element={<CreateUser />} />
      <Route path="/user_list" element={<UserList />} />
    </Routes>
  )
}

export default App
