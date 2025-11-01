import React, {useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../features/postSlice';

function PostList() {
    const dispatch = useDispatch();
    const posts = useSelector((state)=> state.posts.items);
    const status= useSelector((state)=> state.posts.status);

    useEffect(()=>{
        if(status === 'idle'){
            dispatch(fetchPosts());
        }
    }, [status, dispatch]);

    if(status === 'loading'){
        return <p>Loading...</p>;
    }
    if(status === 'failed'){
        return <p>Error loading ...</p>;
    }
    return (
        <div>
            <h1>Posts</h1>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </div>
    );
}

export default PostList;