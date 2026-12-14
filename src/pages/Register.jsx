import React, { useState } from 'react'
import Input from '../components/Input'
import Button from '../components/Button'

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const createAccount = (e) => {
        e.preventDefault();
        fetch(`http://localhost:5001/users?email=${email}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();

        }).then((users) => {
            const newUser = {
                name: name,
                email: email,
                password: password
            }
            return fetch('http://localhost:5001/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newUser)
            });         
        })
    }   

    return (
        <main className='flex flex-1 items-center justify-center py-4 px-16'>
            <form className='w-full max-w-md rounded-lg border border-slate-200 bg-white p-8' onSubmit={createAccount}>
                <h1 className='text-2xl font-bold text-slate-900'>Create an Account</h1>
                <p>Register to access exclusive features</p>
            <div className='mt-6 flex flex-col gap-4'>
                <Input id="name" type='text' label="Full name" placeholder="John Doe" value={name} onChange={(event) => setName(event.target.value)}/>
                <Input id="email" type='email' label="Email address" placeholder="john@example.com" value={email} onChange={(event) => setEmail(event.target.value)}/>   
                <Input id="password" type='password' label="Password" placeholder="••••••••" value={password} onChange={(event) => setPassword(event.target.value)}/>   
                <Input id="confirm-password" type='password' label="Confirm Password" placeholder="••••••••" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)}/>
                <Button type='submit'>
                    Register
                </Button>   

            </div>
        </form>

    </main>
  )
}

export default Register