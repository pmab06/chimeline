function CreatePost() {
    return <>
        <div className="create-post card m-2 p-3 d-flex flex-column form-control">
            <textarea className="create-post-textarea"></textarea>
            <button className="send-button btn btn-primary align-self-end">send</button>
        </div>
    </>
}
export default CreatePost