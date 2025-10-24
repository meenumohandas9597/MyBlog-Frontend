
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'
import CreatePost from './pages/CreatePost'
import EditPage from './pages/EditPage'
import ViewPost from './pages/ViewPost'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
function App() {

  return (
    <>
      <Header />
      <main className='container mt-4'>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:id" element={<PostPage />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/edit/:id" element={<EditPage />} />
          <Route path="/view/:id" element={<ViewPost />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />

    </>
  )
}

export default App
