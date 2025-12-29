import useFetch from "../../hooks/use-fetch";

function CommentsList() {
    const { data, loading } = useFetch('https://dummyjson.com/comments');
    if (loading) return <h1>Fetching Comments. Please wait...</h1>
    return (
        <div>
            <h1>CommentList Page</h1>
            {
                data?.comments?.length > 0 ? (
                    data?.comments.map(commentItem => <div>
                        {/* <img src={commentItem.image} alt="" /> */}
                        <label>{commentItem.body}</label>
                        <p>{commentItem.likes}</p>
                    </div>)
                ) : (null)
            }
        </div>
    )
}

export default CommentsList;