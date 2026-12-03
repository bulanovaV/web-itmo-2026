import React from 'react';

const Footer = ({usersCount, postsCount}) => {
    return (
        <footer>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
            <div>Users: {usersCount}</div>
            <div>Posts: {postsCount}</div>
        </footer>
    );
};

export default Footer;