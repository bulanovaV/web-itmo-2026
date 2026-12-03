import React, {useRef, useState} from 'react';

const Register = ({setPage, registerUser, users}) => {

    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const login = loginInputRef.current.value
        const name = nameInputRef.current.value
        if (login.length < 3 || login.length > 16) {
            setError('Len(login) in [3, 16]')
            return
        }
        if (users.some((user) => user.login === login)) {
            setError('Login is used')
            return
        }

        if (/[^a-z]/.test(login)) {
            setError('In login only lowercase latin letters')
            return
        }

        if (name.length < 1 || name.length > 32) {
            setError('Len(name) in [1, 32]')
            return
        }
        registerUser({
            login: login,
            name: name
        })
        setPage('enter')
    }

    return (
        <div className="enter form-box">
            <div className="header">Register</div>
            <div className="body">
                <form method="post" action="" onSubmit={handleSubmit}>
                    <input type="hidden" name="action" value="register"/>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="login"
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="name">Name</label>
                        </div>
                        <div className="value">
                            <input
                                id="name"
                                name="name"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                </form>
            </div>
        </div>
    );
};

export default Register;