import './App.css';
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

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} registerUser={registerUser} setPage={setPage}/>)
             case 'users':
                return (<Users users={users}/>)

        }
    }, [users, posts, createPost, registerUser])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
            />
            <Footer usersCount={users.length} postsCount={posts.length}/>
        </div>
    );
}

export default App;
