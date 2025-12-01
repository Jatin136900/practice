import React, { useActionState } from 'react';

export default function Form() {
    const handleLogin = (prevData, formData) => {
        let name = formData.get('name');
        let password = formData.get('password');
        let regex = /^[A-Za-z0-9]+$/;

        if (!name || name.length < 5) {
            return { error: 'Name should contain at least 5 characters' };
        } else if (!regex.test(password)) {
            return { error: 'Password can contain only letters and numbers' };
        } else {
            return { message: 'Login Successful ' };
        }
    };

    const [data, action, pending] = useActionState(handleLogin, {});

    return (
        <div>
            <h1>Validation with useActionState in React</h1>

            {data?.message && <span style={{ color: 'green' }}>{data?.message}</span>}
            {data?.error && <span style={{ color: 'red' }}>{data?.error}</span>}

            <form action={action} style={{ marginTop: '20px' }}>
                <input type="text" name="name" placeholder="Enter username" />
                <br /><br />
                <input type="password" name="password" placeholder="Enter password" />
                <br /><br />
                <button type="submit" disabled={pending}>
                    {pending ? 'Logging in...' : 'Login'}
                </button>
            </form>
        </div>
    );
}
