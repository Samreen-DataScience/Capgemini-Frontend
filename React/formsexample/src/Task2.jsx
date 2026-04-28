import React, { useState } from 'react'

const initialUsers = [
	{ id: 1, name: 'Sam', role: 'Developer' },
	{ id: 2, name: 'Riya', role: 'Tester' },
]

const Task2 = () => {
	const [users, setUsers] = useState(initialUsers)
	const [name, setName] = useState('')
	const [role, setRole] = useState('')
	const [editId, setEditId] = useState(null)

	const handleSubmit = (e) => {
		e.preventDefault()
		const cleanName = name.trim()
		const cleanRole = role.trim()

		if (!cleanName || !cleanRole) return

		if (editId !== null) {
			setUsers((prevUsers) =>
				prevUsers.map((user) =>
					user.id === editId ? { ...user, name: cleanName, role: cleanRole } : user
				)
			)
			setEditId(null)
		} else {
			const newUser = {
				id: Date.now(),
				name: cleanName,
				role: cleanRole,
			}
			setUsers((prevUsers) => [...prevUsers, newUser])
		}

		setName('')
		setRole('')
	}

	const handleEdit = (user) => {
		setEditId(user.id)
		setName(user.name)
		setRole(user.role)
	}

	const handleDelete = (id) => {
		setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id))
		if (editId === id) {
			setEditId(null)
			setName('')
			setRole('')
		}
	}

	return (
		<div>


			<form onSubmit={handleSubmit}>
				<div>
					<label htmlFor='name'>Name: </label>
					<input
						id='name'
						type='text'
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder='Enter name'
					/>
                    <br /><br />
				</div>

				<div>
					<label htmlFor='role'>Role: </label>
					<input
						id='role'
						type='text'
						value={role}
						onChange={(e) => setRole(e.target.value)}
						placeholder='Enter role'
					/>
                    <br /><br />
				</div>

				<button type='submit'>{editId !== null ? 'Update User' : 'Add User'}</button>
			</form>

			<hr />

			<h3>Users List</h3>
			{users.length === 0 ? (
				<p>No users found.</p>
			) : (
				<ul>
					{users.map((user) => (
						<li key={user.id}>
							{user.name} - {user.role}{' '}
							<button type='button' onClick={() => handleEdit(user)}>
								Edit
                                							</button>{'     '}
							<button type='button' onClick={() => handleDelete(user.id)}>
								Delete
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}

export default Task2
