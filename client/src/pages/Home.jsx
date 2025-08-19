import Navbar from "../components/Navbar"
import Post from "../components/Post"
import CreatePost from "../components/CreatePost"
function Home(){
    return <>
        <Navbar/>
        <main className="main-container">
            <CreatePost/>
            <Post/>
            <Post/>
            <Post/>
            <Post/>
        </main>
    </>
}
export default Home