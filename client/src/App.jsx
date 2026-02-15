import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Layout from './components/Layout'

import TaskListPage from './components//pages/TaskListPage'
import ShowTask from './components/pages/ShowTask'
import HomePage from './components/pages/HomePage'
const App = () => {
  return (
    
      <Routes >
        <Route path='/' element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path='/task-list' element={<TaskListPage />} />
        <Route path='/show-task/:taskid' element={<ShowTask />} />
        </Route>
      </Routes>
  )
}

export default App;