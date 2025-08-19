function Post() {
    return <>
        <div className="card m-2 w-100">
            <div className="card-body">
                <div className="post-header d-flex flex-row align-items-center">
                    <img className="icon-48 me-2" src="src/assets/ChimelineUser.png"></img>
                    <div className="author-info d-flex flex-column me-2">
                        <h3 className="card-title fs-5">Username</h3>
                        <h4 className="fs-6">@username</h4>
                    </div>
                    <span>1h ago</span>
                </div>
                <div className="post-content">
                    <p>Hello! This is a sample post.</p>
                    <p>This is the second line of the post.</p>
                </div>
                <span>1 like</span>
                <span>2 replies</span>
                <span>3 shares</span>
            </div>
        </div>
    </>
}
export default Post