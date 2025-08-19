import Navbar from "../components/Navbar"
import Post from "../components/Post"
function Home(){
    return <>
        <Navbar/>
        <main className="main-container">
            <Post/>
            <Post/>
            <Post/>
            <Post/>
        </main>
    </>
}
export default Home