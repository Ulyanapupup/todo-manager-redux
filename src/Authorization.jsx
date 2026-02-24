import React, { useState } from 'react';

function ControlledForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    // Проверка имени
    if (!name.trim()) {
      newErrors.name = 'Имя не может быть пустым';
    }

    // Проверка email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email не может быть пустым';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Введите корректный email';
    }

    // Проверка пароля
    if (!password) {
      newErrors.password = 'Пароль не может быть пустым';
    } else if (password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true, если ошибок нет
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validate()) {
      console.log('Submitted:', { name, email, password });
      // Очистка полей
      setName('');
      setEmail('');
      setPassword('');
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit}>
        <div>
            <label>
                Name:
                <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                />
            </label>
            {errors.name && <span style={{ color: 'red' }}> {errors.name}</span>}
        </div>
        <div>
            <label>
                Email:
                <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
            </label>
            {errors.email && <span style={{ color: 'red' }}> {errors.email}</span>}
        </div>
        <div>
            <label>
            Password:
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            </label>
            {errors.password && <span style={{ color: 'red' }}> {errors.password}</span>}
        </div>
      <button type="submit">Submit</button>
    </form>
  );
}

export default ControlledForm;