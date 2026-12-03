import './App.css';
import PostPage from "./components/Middle/Main/Post/PostPage";
import Users from "./components/Middle/Main/Users/Users";
import Register from "./components/Middle/Main/Register/Register";
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";

function App({users: usersData, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [users, setUsers] = useState(usersData)
    const [postId, setPostId] = useState(null)

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId}]
        })
    }, [])

    const registerUser = useCallback((user) => {
        setUsers((users) => {
            const maxId = Math.max(...users.map((user) => user.id)) + 1
            return [...users, {...user, id: maxId}]
        })
    }, [])

    const openPost = useCallback((id) => {
        setPostId(id)
        setPage('post')
    }, [])

    const createComment = useCallback((postId, comment) => {
        const post = posts.find(post => post.id === postId)
        if (!post.comments) {
            post.comments = []
        }
        comment.id = post.comments.length + 1
        post.comments.push(comment)
        setPosts([...posts])
    }, [posts])

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} openPost={openPost}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} registerUser={registerUser} setPage={setPage}/>)
            case 'users':
                return (<Users users={users}/>)
            case 'post':
                return (<PostPage
                    post={posts.find((post) => post.id === postId)}
                    openPost={openPost}
                    createComment={createComment}
                    user={user}
                />)

        }
    }, [users, posts, createPost, registerUser, openPost, postId,  createComment, user])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
                openPost={openPost}
            />
            <Footer usersCount={users.length} postsCount={posts.length}/>
        </div>
    );
}

export default App;
